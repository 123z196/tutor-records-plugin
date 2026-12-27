/** Small JSON stores for the address book and the weekly schedule. */
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  RecordValidationError,
  normalizeStudentName,
  resolveDataDirectory,
} from './storage.js'

export const DEFAULT_COMMON_ADDRESS = '某高校校区'
const MAX_ADDRESS_LENGTH = 200
const MAX_COMMON_ADDRESSES = 20
const MAX_STUDENT_ADDRESSES = 500
const MAX_SCHEDULE_ENTRIES = 200

function requireObject(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new RecordValidationError('请求内容格式不正确。')
  }
  return input
}

function normalizeAddress(value, label, required = false) {
  if (value === undefined || value === null) {
    if (required) throw new RecordValidationError(`请填写${label}。`)
    return ''
  }
  if (typeof value !== 'string') throw new RecordValidationError(`${label}格式不正确。`)
  const normalized = value.replace(/\s+/g, ' ').trim()
  if (normalized === '' && required) throw new RecordValidationError(`请填写${label}。`)
  if (normalized.length > MAX_ADDRESS_LENGTH) {
    throw new RecordValidationError(`${label}不能超过 ${MAX_ADDRESS_LENGTH} 个字符。`)
  }
  return normalized
}

function normalizeAddressBook(input) {
  requireObject(input)
  if (input.commonAddresses !== undefined && !Array.isArray(input.commonAddresses)) {
    throw new RecordValidationError('常用地址格式不正确。')
  }
  if (
    input.studentAddresses !== undefined
    && (input.studentAddresses === null
      || typeof input.studentAddresses !== 'object'
      || Array.isArray(input.studentAddresses))
  ) {
    throw new RecordValidationError('学生地址格式不正确。')
  }

  const commonAddresses = []
  for (const value of input.commonAddresses ?? []) {
    const address = normalizeAddress(value, '常用地址')
    if (address !== '' && !commonAddresses.includes(address)) commonAddresses.push(address)
    if (commonAddresses.length >= MAX_COMMON_ADDRESSES) break
  }
  if (!commonAddresses.includes(DEFAULT_COMMON_ADDRESS)) {
    commonAddresses.unshift(DEFAULT_COMMON_ADDRESS)
  }
  if (commonAddresses[0] !== DEFAULT_COMMON_ADDRESS) {
    const index = commonAddresses.indexOf(DEFAULT_COMMON_ADDRESS)
    if (index > 0) {
      commonAddresses.splice(index, 1)
      commonAddresses.unshift(DEFAULT_COMMON_ADDRESS)
    }
  }

  const studentAddresses = {}
  for (const [rawName, rawAddress] of Object.entries(input.studentAddresses ?? {})) {
    const name = normalizeStudentName(rawName)
    const address = normalizeAddress(rawAddress, '学生地址')
    if (address === '') continue
    studentAddresses[name] = address
    if (Object.keys(studentAddresses).length >= MAX_STUDENT_ADDRESSES) break
  }

  return { commonAddresses, studentAddresses }
}

function readJsonFile(filePath) {
  return readFile(filePath, 'utf8').then(
    text => JSON.parse(text),
    (error) => {
      if (error && error.code === 'ENOENT') return null
      throw error
    },
  )
}

function writeJsonFile(filePath, value) {
  return mkdir(path.dirname(filePath), { recursive: true })
    .then(() => writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8'))
}

function parseScheduleTime(value) {
  if (typeof value !== 'string') throw new RecordValidationError('请填写上课时间。')
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim())
  if (match === null) throw new RecordValidationError('上课时间格式应为 HH:mm。')
  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new RecordValidationError('上课时间格式应为 HH:mm。')
  }
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

function normalizeScheduleEntries(input) {
  requireObject(input)
  if (!Array.isArray(input.entries)) throw new RecordValidationError('日程列表格式不正确。')
  if (input.entries.length > MAX_SCHEDULE_ENTRIES) {
    throw new RecordValidationError(`每周日程最多保存 ${MAX_SCHEDULE_ENTRIES} 条。`)
  }
  const entries = input.entries.map((entry) => {
    requireObject(entry)
    const weekday = Number(entry.weekday)
    if (!Number.isInteger(weekday) || weekday < 1 || weekday > 7) {
      throw new RecordValidationError('星期必须是星期一到星期日。')
    }
    const id = typeof entry.id === 'string' && entry.id.trim() !== ''
      ? entry.id.trim()
      : randomUUID()
    return {
      id,
      weekday,
      time: parseScheduleTime(entry.time),
      student: normalizeStudentName(entry.student),
    }
  })
  entries.sort((left, right) => (
    left.weekday - right.weekday
    || left.time.localeCompare(right.time)
    || left.student.localeCompare(right.student, 'zh')
  ))
  return { entries }
}

/**
 * File-backed address book shared by the commute helper.
 * @param options - optional base folder override for tests.
 */
export function createAddressBookStore({
  baseDir = resolveDataDirectory(),
} = {}) {
  const filePath = path.join(baseDir, 'address-book.json')
  return {
    filePath,
    async read() {
      const parsed = await readJsonFile(filePath)
      return normalizeAddressBook(parsed === null ? {} : parsed)
    },
    async save(input) {
      const value = normalizeAddressBook(input)
      await writeJsonFile(filePath, value)
      return value
    },
  }
}

/**
 * File-backed weekly tutoring schedule.
 * @param options - optional base folder override for tests.
 */
export function createScheduleStore({
  baseDir = resolveDataDirectory(),
} = {}) {
  const filePath = path.join(baseDir, 'schedule.json')
  return {
    filePath,
    async read() {
      const parsed = await readJsonFile(filePath)
      if (parsed === null) return { entries: [] }
      return normalizeScheduleEntries(parsed)
    },
    async save(input) {
      const value = normalizeScheduleEntries(input)
      await writeJsonFile(filePath, value)
      return value
    },
  }
}
