/** File-backed per-student store for saved lesson-preparation plans. */
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  RecordConflictError,
  RecordValidationError,
  normalizeStudentName,
  resolveDataDirectory,
  studentFileStem,
} from './storage.js'

export const PREP_SOURCE_RECORD_LIMIT = 5
export const MAX_PREP_SUBJECT_LENGTH = 80
export const MAX_PREP_VERSION_LENGTH = 80
export const MAX_PREP_CHAPTER_LENGTH = 200
export const MAX_PREP_SECTION_LENGTH = 20000

const GRADE_VALUES = new Set(['1', '2', '3', '4', '5', '6', '7', '8', '9'])
const CONTENT_FIELDS = [
  ['weakPoints', '薄弱点'],
  ['review', '复习与练习'],
  ['newChapter', '新章节知识点'],
  ['classPractice', '随堂练习'],
  ['homework', '课后作业'],
]

export function resolvePrepDirectory(env = process.env) {
  return path.join(resolveDataDirectory(env), 'prep-plans')
}

function requireObject(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new RecordValidationError('请求内容格式不正确。')
  }
  return input
}

function normalizeSingleLine(value, label, maxLength) {
  if (typeof value !== 'string') throw new RecordValidationError(`请填写${label}。`)
  const normalized = value.replace(/\s+/g, ' ').trim()
  if (normalized === '') throw new RecordValidationError(`请填写${label}。`)
  if (normalized.length > maxLength) {
    throw new RecordValidationError(`${label}不能超过 ${maxLength} 个字符。`)
  }
  return normalized
}

function normalizeSection(value, label) {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') throw new RecordValidationError(`${label}格式不正确。`)
  const normalized = value.replace(/\r\n?/g, '\n').trim()
  if (normalized.length > MAX_PREP_SECTION_LENGTH) {
    throw new RecordValidationError(`${label}不能超过 ${MAX_PREP_SECTION_LENGTH} 个字符。`)
  }
  return normalized
}

/** Validate the textbook selection shared by generation and persistence. */
export function normalizePrepMetadata(input) {
  requireObject(input)
  const grade = String(input.grade ?? '').trim()
  if (!GRADE_VALUES.has(grade)) throw new RecordValidationError('年级必须是 1 到 9。')
  return {
    grade,
    subject: normalizeSingleLine(input.subject, '学科', MAX_PREP_SUBJECT_LENGTH),
    version: normalizeSingleLine(input.version, '教材版本', MAX_PREP_VERSION_LENGTH),
    chapter: normalizeSingleLine(input.chapter, '下次新章节', MAX_PREP_CHAPTER_LENGTH),
  }
}

function normalizePrepContent(input) {
  requireObject(input)
  const content = {}
  for (const [key, label] of CONTENT_FIELDS) {
    content[key] = normalizeSection(input[key], label)
  }
  return content
}

function normalizeSourceCount(value) {
  if (value === undefined || value === null) return 0
  if (!Number.isInteger(value) || value < 0 || value > PREP_SOURCE_RECORD_LIMIT) {
    throw new RecordValidationError('参考记录数量不正确。')
  }
  return value
}

function normalizePlanId(value) {
  if (typeof value !== 'string' || value.trim() === '' || value.length > 100) {
    throw new RecordValidationError('备课方案编号不正确。')
  }
  return value.trim()
}

/** Validate a new saved plan. */
export function normalizePrepSaveInput(input) {
  requireObject(input)
  return {
    student: normalizeStudentName(input.student),
    ...normalizePrepMetadata(input),
    ...normalizePrepContent(input),
    sourceCount: normalizeSourceCount(input.sourceCount),
  }
}

/** Validate an edit, including an optional move to a different student. */
export function normalizePrepUpdateInput(input) {
  requireObject(input)
  const sourceStudent = normalizeStudentName(input.student)
  const nextStudent = input.nextStudent === undefined
    ? sourceStudent
    : normalizeStudentName(input.nextStudent)
  return {
    id: normalizePlanId(input.id),
    sourceStudent,
    student: nextStudent,
    ...normalizePrepMetadata(input),
    ...normalizePrepContent(input),
    sourceCount: normalizeSourceCount(input.sourceCount),
  }
}

function prepFilePath(directory, student) {
  return path.join(directory, `${studentFileStem(student)}.json`)
}

function comparePlansNewestFirst(left, right) {
  const leftTime = typeof left.updatedAt === 'string' ? left.updatedAt : ''
  const rightTime = typeof right.updatedAt === 'string' ? right.updatedAt : ''
  if (leftTime !== rightTime) return leftTime < rightTime ? 1 : -1
  return String(left.id).localeCompare(String(right.id))
}

function readPrepFile(raw, filePath) {
  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new Error(`备课方案文件不是有效的 JSON：${filePath}`)
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(`备课方案文件格式不正确：${filePath}`)
  }
  return {
    student: normalizeStudentName(parsed.student),
    plans: Array.isArray(parsed.plans) ? parsed.plans : [],
  }
}

async function readPrepFileIfExists(filePath, student) {
  try {
    return readPrepFile(await readFile(filePath, 'utf8'), filePath)
  } catch (error) {
    if (error && error.code === 'ENOENT') return { student, plans: [] }
    throw error
  }
}

async function writePrepFile(filePath, student, plans) {
  await mkdir(path.dirname(filePath), { recursive: true })
  await writeFile(
    filePath,
    `${JSON.stringify({ student, plans }, null, 2)}\n`,
    'utf8',
  )
}

/**
 * Create the per-student lesson-preparation store.
 * @param options - optional base folder and clock overrides for tests.
 */
export function createPrepStore({
  baseDir = resolveDataDirectory(),
  now = () => new Date(),
} = {}) {
  const directory = path.join(baseDir, 'prep-plans')
  let writeChain = Promise.resolve()

  const enqueue = (operation) => {
    const run = writeChain.then(operation)
    writeChain = run.catch(() => {})
    return run
  }

  const readAllNow = async () => {
    await mkdir(directory, { recursive: true })
    let entries = []
    try {
      entries = await readdir(directory, { withFileTypes: true })
    } catch (error) {
      if (!error || error.code !== 'ENOENT') throw error
    }
    const students = []
    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith('.json')) continue
      const filePath = path.join(directory, entry.name)
      const parsed = readPrepFile(await readFile(filePath, 'utf8'), filePath)
      if (parsed.plans.length === 0) continue
      students.push({
        name: parsed.student,
        filePath,
        plans: parsed.plans.slice().sort(comparePlansNewestFirst),
      })
    }
    students.sort((left, right) => left.name.localeCompare(right.name, 'zh'))
    return { students, directoryPath: directory }
  }

  const readAll = () => enqueue(readAllNow)

  const save = (input) => enqueue(async () => {
    const planInput = normalizePrepSaveInput(input)
    const filePath = prepFilePath(directory, planInput.student)
    const existing = await readPrepFileIfExists(filePath, planInput.student)
    const timestamp = now().toISOString()
    const plan = {
      id: randomUUID(),
      createdAt: timestamp,
      updatedAt: timestamp,
      ...planInput,
    }
    delete plan.student
    existing.plans.unshift(plan)
    await writePrepFile(filePath, planInput.student, existing.plans)
    return {
      ...(await readAllNow()),
      savedStudent: planInput.student,
      savedPlanId: plan.id,
    }
  })

  const update = (input) => enqueue(async () => {
    const planInput = normalizePrepUpdateInput(input)
    const sourcePath = prepFilePath(directory, planInput.sourceStudent)
    const targetPath = prepFilePath(directory, planInput.student)
    const source = await readPrepFileIfExists(sourcePath, planInput.sourceStudent)
    const index = source.plans.findIndex(plan => plan && plan.id === planInput.id)
    if (index < 0) {
      throw new RecordConflictError('这份备课方案已不存在或已被修改，请刷新后重试。')
    }
    const previous = source.plans[index]
    const timestamp = now().toISOString()
    const updated = {
      id: planInput.id,
      createdAt: typeof previous.createdAt === 'string' ? previous.createdAt : timestamp,
      updatedAt: timestamp,
      ...planInput,
    }
    delete updated.sourceStudent
    delete updated.student
    source.plans.splice(index, 1)

    if (sourcePath === targetPath) {
      source.plans.unshift(updated)
      await writePrepFile(sourcePath, planInput.student, source.plans)
    } else {
      const target = await readPrepFileIfExists(targetPath, planInput.student)
      target.plans.unshift(updated)
      await writePrepFile(targetPath, planInput.student, target.plans)
      if (source.plans.length > 0) {
        await writePrepFile(sourcePath, planInput.sourceStudent, source.plans)
      } else {
        try {
          await unlink(sourcePath)
        } catch (error) {
          if (!error || error.code !== 'ENOENT') throw error
        }
      }
    }

    return {
      ...(await readAllNow()),
      savedStudent: planInput.student,
      savedPlanId: planInput.id,
    }
  })

  const remove = (input) => enqueue(async () => {
    requireObject(input)
    const student = normalizeStudentName(input.student)
    const id = normalizePlanId(input.id)
    const filePath = prepFilePath(directory, student)
    const existing = await readPrepFileIfExists(filePath, student)
    const index = existing.plans.findIndex(plan => plan && plan.id === id)
    if (index < 0) {
      throw new RecordConflictError('这份备课方案已不存在或已被修改，请刷新后重试。')
    }
    existing.plans.splice(index, 1)
    if (existing.plans.length > 0) {
      await writePrepFile(filePath, student, existing.plans)
    } else {
      try {
        await unlink(filePath)
      } catch (error) {
        if (!error || error.code !== 'ENOENT') throw error
      }
    }
    return { ...(await readAllNow()), deletedStudent: student }
  })

  return { directory, readAll, save, update, remove }
}
