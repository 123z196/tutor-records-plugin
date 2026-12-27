/** File-backed storage for tutoring records: one text file per student. */
import { appendFile, mkdir, readFile, readdir, rename, unlink, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { homedir } from 'node:os'
import path from 'node:path'

/** Longest accepted student name, in JavaScript string code units. */
export const MAX_STUDENT_LENGTH = 80

/** Longest accepted text in each feedback section. */
export const MAX_LESSON_SECTION_LENGTH = 3000

/** Longest accepted next-lesson plan, in Unicode code points. */
export const MAX_NEXT_PLAN_LENGTH = 300

const LEGACY_RECORD_PATTERN = /^(.+?)-(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}))?-(.*)$/
const LESSON_AT_PATTERN = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})$/
const FILE_TIMESTAMP_PATTERN = /^(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}))?$/
const FILE_HEADER_PATTERN = /^#\s*学生[:：]\s*(.*)$/
const MIGRATION_MARKER = '.legacy-v2-migrated'

/** Input that cannot be saved as a tutoring record. */
export class RecordValidationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'RecordValidationError'
  }
}

/** Input that points at a record which no longer matches the file. */
export class RecordConflictError extends Error {
  constructor(message) {
    super(message)
    this.name = 'RecordConflictError'
  }
}

/**
 * Resolve the legacy single-file path, which is also the base folder of the
 * per-student files.
 * @param env - environment carrying the DSH home directory.
 * @returns absolute path of the legacy records file.
 */
export function resolveDataFile(env = process.env) {
  const configured = typeof env.DSH_HOME === 'string' ? env.DSH_HOME.trim() : ''
  const dshHome = configured === '' ? path.join(homedir(), '.dsh') : configured
  return path.join(dshHome, 'tutor-records', 'tutor-records.txt')
}

/**
 * Resolve the folder that contains the legacy file and the students folder.
 * @param env - environment carrying the DSH home directory.
 * @returns absolute path of the records folder.
 */
export function resolveDataDirectory(env = process.env) {
  return path.dirname(resolveDataFile(env))
}

/**
 * Resolve the folder holding one text file per student.
 * @param env - environment carrying the DSH home directory.
 * @returns absolute path of the students folder.
 */
export function resolveStudentsDirectory(env = process.env) {
  return path.join(resolveDataDirectory(env), 'students')
}

function pad2(value) {
  return String(value).padStart(2, '0')
}

/**
 * Format a local calendar date as YYYY-MM-DD.
 * @param date - date to format.
 * @returns the local date.
 */
export function formatLocalDate(date = new Date()) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
}

/**
 * Format a local clock time as HH:mm.
 * @param date - date to format.
 * @returns the local time.
 */
export function formatLocalTime(date = new Date()) {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`
}

/**
 * Format a local date and time as YYYY-MM-DD HH:mm.
 * @param date - date to format.
 * @returns the local timestamp.
 */
export function formatLocalTimestamp(date = new Date()) {
  return `${formatLocalDate(date)} ${formatLocalTime(date)}`
}

function singleLine(value) {
  return value.replace(/[\r\n\t]+/g, ' ').trim()
}

function normalizedText(value) {
  return singleLine(value).normalize('NFC')
}

/**
 * Validate and normalize a student name.
 * @param value - submitted student name.
 * @returns the normalized name.
 */
export function normalizeStudentName(value) {
  if (typeof value !== 'string') {
    throw new RecordValidationError('请输入学生姓名。')
  }
  const student = normalizedText(value)
  if (student === '') throw new RecordValidationError('请输入学生姓名。')
  if (student.length > MAX_STUDENT_LENGTH) {
    throw new RecordValidationError(`学生姓名不能超过 ${MAX_STUDENT_LENGTH} 个字符。`)
  }
  return student
}

function parseLessonAt(value) {
  if (typeof value !== 'string') {
    throw new RecordValidationError('请选择有效的上课时间。')
  }
  const match = LESSON_AT_PATTERN.exec(value.trim())
  if (match === null) {
    throw new RecordValidationError('请选择有效的上课时间。')
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const hour = Number(match[4])
  const minute = Number(match[5])
  const probe = new Date(year, month - 1, day, hour, minute, 0, 0)
  if (
    probe.getFullYear() !== year
    || probe.getMonth() !== month - 1
    || probe.getDate() !== day
    || probe.getHours() !== hour
    || probe.getMinutes() !== minute
  ) {
    throw new RecordValidationError('请选择有效的上课时间。')
  }

  const date = `${match[1]}-${match[2]}-${match[3]}`
  const time = `${match[4]}:${match[5]}`
  return { date, time, timestamp: `${date} ${time}` }
}

function parseFileTimestamp(value) {
  const match = FILE_TIMESTAMP_PATTERN.exec(value)
  if (match === null) return null
  return { date: match[1], time: match[2] ?? '', timestamp: value }
}

export function studentFileStem(student) {
  const normalized = student.normalize('NFC')
  const safe = normalized
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, '_')
    .replace(/[. ]+$/g, '')
    .slice(0, 48)
  const base = safe === '' ? 'student' : safe
  const hash = createHash('sha256').update(normalized, 'utf8').digest('hex').slice(0, 10)
  return `${base}-${hash}`
}

function studentFileBaseName(student) {
  return `${studentFileStem(student)}.txt`
}

function studentFilePath(studentsDirectory, student) {
  return path.join(studentsDirectory, studentFileBaseName(student))
}

function studentFileHeader(student) {
  return `# 学生：${student}\n# 上课时间\t上课内容\t上课状态\t课堂总结\t下次课计划\t本次薄弱点\n`
}

/**
 * Validate and normalize the lesson feedback. New records use lessonContent
 * and weakPoint; lessonStatus/lessonSummary remain optional for old records.
 * @param input - object carrying lessonContent, weakPoint, and optional old fields.
 * @returns the normalized feedback sections.
 */
export function normalizeFeedbackSections(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new RecordValidationError('请求内容格式不正确。')
  }
  if (typeof input.lessonContent !== 'string') throw new RecordValidationError('请输入上课内容。')
  const lessonContent = normalizedText(input.lessonContent)
  if (lessonContent === '') throw new RecordValidationError('请输入上课内容。')
  if (lessonContent.length > MAX_LESSON_SECTION_LENGTH) {
    throw new RecordValidationError(`上课内容不能超过 ${MAX_LESSON_SECTION_LENGTH} 个字符。`)
  }
  function optionalSection(key, label, formatMessage) {
    const raw = input[key]
    if (raw === undefined || raw === null) return ''
    if (typeof raw !== 'string') throw new RecordValidationError(formatMessage)
    const value = normalizedText(raw)
    if (value.length > MAX_LESSON_SECTION_LENGTH) {
      throw new RecordValidationError(`${label}不能超过 ${MAX_LESSON_SECTION_LENGTH} 个字符。`)
    }
    return value
  }
  const weakPoint = optionalSection('weakPoint', '本次薄弱点', '本次薄弱点格式不正确。')
  const lessonStatus = optionalSection('lessonStatus', '上课状态', '上课状态格式不正确。')
  const lessonSummary = optionalSection('lessonSummary', '课堂总结', '课堂总结格式不正确。')
  if (weakPoint === '' && lessonStatus === '' && lessonSummary === '') {
    throw new RecordValidationError('请填写本次薄弱点。')
  }
  return {
    lessonContent,
    weakPoint,
    lessonStatus,
    lessonSummary,
  }
}

/**
 * Validate and normalize the fields the page submits.
 * @param input - submitted student, lessonAt, and feedback fields.
 * @param now - clock used when the caller does not supply a lesson time.
 * @returns a ready-to-serialize record.
 */
export function normalizeRecordInput(input, now = new Date()) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new RecordValidationError('请求内容格式不正确。')
  }

  const student = normalizeStudentName(input.student)
  const normalizedSections = normalizeFeedbackSections(input)

  if (input.lessonAt !== undefined && typeof input.lessonAt !== 'string') {
    throw new RecordValidationError('请选择有效的上课时间。')
  }
  if (input.lessonAt === '') {
    throw new RecordValidationError('请选择上课时间。')
  }
  const lesson = parseLessonAt(input.lessonAt === undefined ? formatLocalTimestamp(now) : input.lessonAt)

  let nextPlan = ''
  if (input.nextPlan !== undefined && input.nextPlan !== null) {
    if (typeof input.nextPlan !== 'string') {
      throw new RecordValidationError('下次课计划格式不正确。')
    }
    nextPlan = normalizedText(input.nextPlan)
    if (Array.from(nextPlan).length > MAX_NEXT_PLAN_LENGTH) {
      throw new RecordValidationError(`下次课计划不能超过 ${MAX_NEXT_PLAN_LENGTH} 个字符。`)
    }
  }

  return {
    student,
    date: lesson.date,
    time: lesson.time,
    timestamp: lesson.timestamp,
    lessonContent: normalizedSections.lessonContent,
    weakPoint: normalizedSections.weakPoint,
    lessonStatus: normalizedSections.lessonStatus,
    lessonSummary: normalizedSections.lessonSummary,
    nextPlan,
  }
}

/**
 * Write one record as one tab-separated line.
 * @param record - normalized record.
 * @returns the tab-separated record line, preserving the old columns.
 */
export function serializeRecord(record) {
  const parts = [record.timestamp, record.lessonContent, record.lessonStatus, record.lessonSummary]
  const nextPlan = typeof record.nextPlan === 'string' ? record.nextPlan : ''
  const weakPoint = typeof record.weakPoint === 'string' ? record.weakPoint : ''
  if (weakPoint !== '') {
    // Keep nextPlan in column 5 so old five-column files remain readable, and
    // put the explicit weak point in the new sixth column.
    parts.push(nextPlan, weakPoint)
  } else if (nextPlan !== '') {
    parts.push(nextPlan)
  }
  return parts.join('\t')
}

/**
 * Read old single-file records for the one-time migration.
 * @param text - contents of the legacy records file.
 * @returns parsed legacy records in file order.
 */
export function parseLegacyRecords(text) {
  const records = []
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trimEnd()
    if (line === '') continue
    const match = LEGACY_RECORD_PATTERN.exec(line)
    if (match === null) {
      records.push({ student: '', date: '', time: '', timestamp: '', content: line, raw: line, valid: false })
    } else {
      const date = match[2]
      const time = match[3] ?? ''
      records.push({
        student: match[1],
        date,
        time,
        timestamp: time === '' ? date : `${date} ${time}`,
        content: match[4],
        raw: line,
        valid: true,
      })
    }
  }
  return records
}

/**
 * Read one per-student file.
 * @param text - contents of the student file.
 * @returns the student name from the header and parsed records in file order.
 */
export function parseStudentFile(text) {
  let name = ''
  const records = []
  const lines = text.split(/\r?\n/)
  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const rawLine = lines[lineIndex]
    const line = rawLine.trimEnd()
    if (line === '') continue
    if (line.startsWith('#')) {
      const header = FILE_HEADER_PATTERN.exec(line)
      if (header !== null) name = normalizedText(header[1])
      continue
    }

    const parts = line.split('\t')
    const stamp = parts.length === 4 || parts.length === 5 || parts.length === 6
      ? parseFileTimestamp(parts[0])
      : null
    if (stamp === null) {
      records.push({
        student: name,
        line: lineIndex,
        date: '',
        time: '',
        timestamp: '',
        lessonContent: '',
        weakPoint: '',
        lessonStatus: '',
        lessonSummary: '',
        nextPlan: '',
        raw: line,
        valid: false,
      })
    } else {
      records.push({
        student: name,
        line: lineIndex,
        date: stamp.date,
        time: stamp.time,
        timestamp: stamp.timestamp,
        lessonContent: parts[1],
        weakPoint: parts[5] ?? '',
        lessonStatus: parts[2],
        lessonSummary: parts[3],
        nextPlan: parts[4] ?? '',
        raw: line,
        valid: true,
      })
    }
  }
  return { name, records }
}

/**
 * Order records by lesson time, newest first. Records with the same time keep
 * their file order, and malformed records without a time sort last.
 * @param records - records in file order.
 * @returns a new array ordered newest first.
 */
export function sortRecordsNewestFirst(records) {
  return records
    .map((record, index) => ({ record, index }))
    .sort((left, right) => {
      const leftTimestamp = left.record !== null && typeof left.record === 'object'
        && typeof left.record.timestamp === 'string'
        ? left.record.timestamp
        : ''
      const rightTimestamp = right.record !== null && typeof right.record === 'object'
        && typeof right.record.timestamp === 'string'
        ? right.record.timestamp
        : ''
      if (leftTimestamp === '' && rightTimestamp === '') return left.index - right.index
      if (leftTimestamp === '') return 1
      if (rightTimestamp === '') return -1
      if (leftTimestamp === rightTimestamp) return left.index - right.index
      return leftTimestamp > rightTimestamp ? -1 : 1
    })
    .map(entry => entry.record)
}

function compareStudentsNewestFirst(left, right) {
  const leftLatest = left.records.length > 0 ? left.records[0].timestamp : ''
  const rightLatest = right.records.length > 0 ? right.records[0].timestamp : ''
  if (leftLatest !== rightLatest) return leftLatest > rightLatest ? -1 : 1
  return left.name < right.name ? -1 : left.name > right.name ? 1 : 0
}

async function appendRecordsToStudentFile(studentsDirectory, student, records) {
  if (records.length === 0) return studentFilePath(studentsDirectory, student)
  await mkdir(studentsDirectory, { recursive: true })
  const filePath = studentFilePath(studentsDirectory, student)

  let existing = null
  try {
    existing = await readFile(filePath, 'utf8')
  } catch (error) {
    if (!error || error.code !== 'ENOENT') throw error
  }

  let prefix = ''
  if (existing === null || existing.length === 0) prefix = studentFileHeader(student)
  else if (!existing.endsWith('\n')) prefix = '\n'

  const body = `${records.map(serializeRecord).join('\n')}\n`
  await appendFile(filePath, `${prefix}${body}`, 'utf8')
  return filePath
}

async function readStudentFile(studentsDirectory, student) {
  const filePath = studentFilePath(studentsDirectory, student)
  try {
    return parseStudentFile(await readFile(filePath, 'utf8'))
  } catch (error) {
    if (!error || error.code !== 'ENOENT') throw error
    return null
  }
}

function assertRecordReference(input) {
  if (!Number.isInteger(input.line) || input.line < 0) {
    throw new RecordValidationError('记录位置无效。')
  }
  if (typeof input.expectedRaw !== 'string') {
    throw new RecordValidationError('记录标识无效。')
  }
}

async function readEditableStudentFile(studentsDirectory, student) {
  const filePath = studentFilePath(studentsDirectory, student)
  let text
  try {
    text = await readFile(filePath, 'utf8')
  } catch (error) {
    if (!error || error.code !== 'ENOENT') throw error
    throw new RecordConflictError('这条记录已经不存在，请刷新后重试。')
  }
  return { filePath, lines: text.split(/\r?\n/) }
}

function assertRecordTarget(lines, line, expectedRaw) {
  if (line >= lines.length) {
    throw new RecordConflictError('这条记录已经不存在，请刷新后重试。')
  }
  if (lines[line].trimEnd() !== expectedRaw) {
    throw new RecordConflictError('这条记录已经发生变化，请刷新后重试。')
  }
}

function hasRecordLines(lines) {
  return lines.some(line => line !== '' && !line.startsWith('#'))
}

async function migrationAlreadyDone(markerFile) {
  try {
    await readFile(markerFile)
    return true
  } catch (error) {
    if (!error || error.code !== 'ENOENT') throw error
    return false
  }
}

async function migrateLegacyFile(legacyFile, studentsDirectory, markerFile) {
  if (await migrationAlreadyDone(markerFile)) return

  let legacyText
  try {
    legacyText = await readFile(legacyFile, 'utf8')
  } catch (error) {
    if (!error || error.code !== 'ENOENT') throw error
    return
  }

  const legacyRecords = parseLegacyRecords(legacyText)
    .filter(record => record.valid && normalizedText(record.student) !== '')
  const groups = new Map()
  for (const record of legacyRecords) {
    const name = normalizedText(record.student)
    const migrated = {
      student: name,
      date: record.date,
      time: record.time,
      timestamp: record.timestamp,
      lessonContent: '',
      weakPoint: '',
      lessonStatus: '',
      lessonSummary: normalizedText(record.content),
      nextPlan: '',
    }
    const group = groups.get(name) ?? []
    group.push(migrated)
    groups.set(name, group)
  }

  for (const [name, records] of groups) {
    const existing = await readStudentFile(studentsDirectory, name)
    const counts = new Map()
    if (existing !== null) {
      for (const record of existing.records) {
        if (!record.valid) continue
        const key = serializeRecord(record)
        counts.set(key, (counts.get(key) ?? 0) + 1)
      }
    }

    const toAppend = []
    for (const record of records) {
      const key = serializeRecord(record)
      const count = counts.get(key) ?? 0
      if (count > 0) counts.set(key, count - 1)
      else toAppend.push(record)
    }
    if (toAppend.length > 0) {
      await appendRecordsToStudentFile(studentsDirectory, name, toAppend)
    }
  }

  await mkdir(path.dirname(markerFile), { recursive: true })
  await writeFile(markerFile, `${new Date().toISOString()}\n`, 'utf8')

  try {
    const backup = path.join(
      path.dirname(legacyFile),
      `tutor-records.legacy.${Date.now()}.bak.txt`,
    )
    await rename(legacyFile, backup)
  } catch {
    // The marker prevents a second migration even when the old file cannot be
    // moved, such as when another program has it open.
    // Keep the old file as a backup; the migrated students folder is complete.
  }
}

/**
 * Create the file-backed per-student record store.
 * @param options - optional base folder and clock overrides for tests.
 * @returns read-all, append, update, and delete operations over the students folder.
 */
export function createRecordStore({
  baseDir = resolveDataDirectory(),
  now = () => new Date(),
} = {}) {
  const legacyFile = path.join(baseDir, 'tutor-records.txt')
  const studentsDirectory = path.join(baseDir, 'students')
  const markerFile = path.join(baseDir, MIGRATION_MARKER)
  let migrationChecked = false
  let writeChain = Promise.resolve()

  const ensureMigration = async () => {
    if (migrationChecked) return
    await migrateLegacyFile(legacyFile, studentsDirectory, markerFile)
    migrationChecked = true
  }

  const enqueue = (operation) => {
    const run = writeChain.then(operation)
    writeChain = run.catch(() => {})
    return run
  }

  const readAllNow = async () => {
    await mkdir(studentsDirectory, { recursive: true })
    let entries = []
    try {
      entries = await readdir(studentsDirectory, { withFileTypes: true })
    } catch (error) {
      if (!error || error.code !== 'ENOENT') throw error
    }

    const students = []
    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith('.txt')) continue
      const filePath = path.join(studentsDirectory, entry.name)
      const parsed = parseStudentFile(await readFile(filePath, 'utf8'))
      if (parsed.name === '') continue
      students.push({
        name: parsed.name,
        filePath,
        records: sortRecordsNewestFirst(parsed.records),
      })
    }
    students.sort(compareStudentsNewestFirst)
    return { students, directoryPath: studentsDirectory }
  }

  /**
   * Read every student and their records, newest lesson first.
   * @returns all students, their per-student file paths, and their records.
   */
  const readAll = () => enqueue(async () => {
    await ensureMigration()
    return readAllNow()
  })

  /**
   * Append one validated record to its student's own file.
   * @param input - submitted student, lessonAt, and three feedback fields.
   * @returns all students after the save, plus the saved student's name.
   */
  const append = (input) => enqueue(async () => {
    const record = normalizeRecordInput(input, now())
    await ensureMigration()
    await appendRecordsToStudentFile(studentsDirectory, record.student, [record])
    const snapshot = await readAllNow()
    return { ...snapshot, savedStudent: record.student }
  })

  /**
   * Update one record, optionally moving it to another student.
   * @param input - source student, line reference, optional nextStudent, and
   *   the updated lesson time and feedback fields.
   * @returns all students after the change, plus the edited student's name.
   */
  const updateRecord = (input) => enqueue(async () => {
    await ensureMigration()
    if (input === null || typeof input !== 'object' || Array.isArray(input)) {
      throw new RecordValidationError('请求内容格式不正确。')
    }
    const sourceStudent = normalizeStudentName(input.student)
    assertRecordReference(input)
    const nextStudent = input.nextStudent === undefined ? input.student : input.nextStudent
    const record = normalizeRecordInput({
      student: nextStudent,
      lessonAt: input.lessonAt,
      lessonContent: input.lessonContent,
      weakPoint: input.weakPoint,
      lessonStatus: input.lessonStatus,
      lessonSummary: input.lessonSummary,
      nextPlan: input.nextPlan,
    }, now())

    const sourcePath = studentFilePath(studentsDirectory, sourceStudent)
    const targetPath = studentFilePath(studentsDirectory, record.student)
    const { filePath, lines } = await readEditableStudentFile(studentsDirectory, sourceStudent)
    assertRecordTarget(lines, input.line, input.expectedRaw)

    if (sourcePath === targetPath) {
      lines[input.line] = serializeRecord(record)
      await writeFile(filePath, lines.join('\n'), 'utf8')
    } else {
      // Append the target before removing the source so an interrupted move
      // can at worst leave a duplicate, never lose the edited record.
      await appendRecordsToStudentFile(studentsDirectory, record.student, [record])
      lines.splice(input.line, 1)
      if (hasRecordLines(lines)) {
        await writeFile(filePath, lines.join('\n'), 'utf8')
      } else {
        try {
          await unlink(filePath)
        } catch (error) {
          if (!error || error.code !== 'ENOENT') throw error
        }
      }
    }

    const snapshot = await readAllNow()
    return { ...snapshot, savedStudent: record.student }
  })

  /**
   * Delete one record from its student file.
   * @param input - source student, line reference, and expected raw line.
   * @returns all students after the deletion.
   */
  const deleteRecord = (input) => enqueue(async () => {
    await ensureMigration()
    if (input === null || typeof input !== 'object' || Array.isArray(input)) {
      throw new RecordValidationError('请求内容格式不正确。')
    }
    const sourceStudent = normalizeStudentName(input.student)
    assertRecordReference(input)
    const { filePath, lines } = await readEditableStudentFile(studentsDirectory, sourceStudent)
    assertRecordTarget(lines, input.line, input.expectedRaw)
    lines.splice(input.line, 1)
    if (hasRecordLines(lines)) {
      await writeFile(filePath, lines.join('\n'), 'utf8')
    } else {
      try {
        await unlink(filePath)
      } catch (error) {
        if (!error || error.code !== 'ENOENT') throw error
      }
    }

    const snapshot = await readAllNow()
    return { ...snapshot, deletedStudent: sourceStudent }
  })

  return {
    baseDir,
    legacyFile,
    studentsDirectory,
    readAll,
    append,
    updateRecord,
    deleteRecord,
  }
}
