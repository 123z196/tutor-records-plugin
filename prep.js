/** Generation of a structured lesson-preparation plan from recent records. */
import { PREP_SOURCE_RECORD_LIMIT } from './prep-store.js'

const GRADE_LABELS = {
  1: '一年级',
  2: '二年级',
  3: '三年级',
  4: '四年级',
  5: '五年级',
  6: '六年级',
  7: '七年级',
  8: '八年级',
  9: '九年级',
}

const SECTION_KEYS = ['review', 'newChapter', 'classPractice']

const SYSTEM_PROMPT = [
  '你是一名中小学家教教研助理。请根据学生最近的上课反馈和指定的新章节，生成一份可直接用于备课的方案。',
  '先根据最近记录中的上课内容与薄弱点，再围绕薄弱点和新章节安排复习、随堂练习与课后作业。',
  '内容要符合指定年级、学科、教材版本和新章节，具体、可执行，不要编造最近记录中没有的信息。',
  '只输出一个 JSON 对象，不要 Markdown、代码块、标题或任何额外说明。',
  'JSON 必须包含以下字符串字段：review（针对薄弱点的复习与练习）、newChapter（新章节知识点）、classPractice（随堂练习与课后作业，先写随堂练习，再写课后作业）。',
  '每个字段都可以使用换行，但只写该字段的正文。',
].join('\n')

/** A model-call or response-format failure while generating a preparation plan. */
export class PrepGenerationError extends Error {
  constructor(message, options) {
    super(message, options)
    this.name = 'PrepGenerationError'
  }
}

/**
 * Select the most recent records that actually contain feedback.
 * @param records - all records of one student, newest first.
 * @returns at most five records with content, in newest-first order.
 */
export function selectPrepRecords(records) {
  if (!Array.isArray(records)) return []
  return records
    .filter(record => record !== null && typeof record === 'object' && record.valid !== false)
    .filter(record => (
      (typeof record.lessonContent === 'string' && record.lessonContent.trim() !== '')
      || (typeof record.weakPoint === 'string' && record.weakPoint.trim() !== '')
      || (typeof record.lessonStatus === 'string' && record.lessonStatus.trim() !== '')
      || (typeof record.lessonSummary === 'string' && record.lessonSummary.trim() !== '')
      || (typeof record.nextPlan === 'string' && record.nextPlan.trim() !== '')
    ))
    .slice(0, PREP_SOURCE_RECORD_LIMIT)
}

function formatRecord(record, index) {
  const timestamp = typeof record.timestamp === 'string' && record.timestamp !== ''
    ? record.timestamp
    : [record.date, record.time].filter(part => typeof part === 'string' && part !== '').join(' ')
  const lines = [`记录 ${index + 1}（${timestamp || '时间未知'}）`]
  if (typeof record.lessonContent === 'string' && record.lessonContent.trim() !== '') {
    lines.push(`上课内容：${record.lessonContent.trim()}`)
  }
  if (typeof record.weakPoint === 'string' && record.weakPoint.trim() !== '') {
    lines.push(`本次薄弱点：${record.weakPoint.trim()}`)
  }
  if (typeof record.lessonStatus === 'string' && record.lessonStatus.trim() !== '') {
    lines.push(`上课状态：${record.lessonStatus.trim()}`)
  }
  if (typeof record.lessonSummary === 'string' && record.lessonSummary.trim() !== '') {
    lines.push(`课堂总结：${record.lessonSummary.trim()}`)
  }
  if (typeof record.nextPlan === 'string' && record.nextPlan.trim() !== '') {
    lines.push(`下次课计划：${record.nextPlan.trim()}`)
  }
  return lines.join('\n')
}

/**
 * Build the prompt carrying recent feedback and the textbook selection.
 * @param options - selected records and normalized textbook metadata.
 * @returns the user prompt.
 */
export function buildPrepPrompt({ records, metadata }) {
  const recent = selectPrepRecords(records)
  const recordText = recent.length > 0
    ? recent.map((record, index) => formatRecord(record, index)).join('\n\n')
    : '（没有可用的历史上课记录）'
  return [
    '请根据以下最近上课记录，为学生准备下一次家教课。',
    `最近的上课记录（按时间从新到旧，最多 ${PREP_SOURCE_RECORD_LIMIT} 条）：`,
    recordText,
    '',
    '下次新章节：',
    `年级：${GRADE_LABELS[metadata.grade] ?? `${metadata.grade}年级`}`,
    `学科：${metadata.subject}`,
    `教材版本：${metadata.version}`,
    `章节：${metadata.chapter}`,
    '',
    '请根据最近记录中的上课内容与薄弱点，生成三个部分的备课内容。',
    '只输出 JSON 对象，字段为 review、newChapter、classPractice；第三段 classPractice 请同时包含随堂练习和课后作业。',
  ].join('\n')
}

/** Find and parse the first JSON object in model output. */
function extractJsonObject(text) {
  const start = text.indexOf('{')
  if (start < 0) return null
  let depth = 0
  let inString = false
  let escaped = false
  for (let index = start; index < text.length; index += 1) {
    const char = text[index]
    if (inString) {
      if (escaped) escaped = false
      else if (char === '\\') escaped = true
      else if (char === '"') inString = false
      continue
    }
    if (char === '"') {
      inString = true
    } else if (char === '{') {
      depth += 1
    } else if (char === '}') {
      depth -= 1
      if (depth === 0) {
        const slice = text.slice(start, index + 1)
        try {
          return JSON.parse(slice)
        } catch {
          return null
        }
      }
    }
  }
  return null
}

function textValue(value) {
  if (typeof value === 'string') return value.replace(/\r\n?/g, '\n').trim()
  if (Array.isArray(value)) {
    return value.map(item => textValue(item)).filter(item => item !== '').join('\n').trim()
  }
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  return ''
}

function parseSections(text) {
  const parsed = extractJsonObject(text)
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new PrepGenerationError('模型没有返回有效的结构化备课方案。')
  }
  const result = {}
  for (const key of SECTION_KEYS) result[key] = textValue(parsed[key])
  if (SECTION_KEYS.some(key => result[key] === '')) {
    throw new PrepGenerationError('模型返回的备课方案不完整，请重试。')
  }
  return result
}

/**
 * Ask the configured default model for a structured preparation plan.
 * @param options - LLM service, selection, records, metadata, and optional deadline.
 * @returns the three generated text sections.
 */
export async function generateLessonPrep({
  llm,
  selection,
  records,
  metadata,
  timeoutMs = 120_000,
}) {
  const controller = new AbortController()
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort(new Error('lesson preparation request timed out'))
  }, timeoutMs)

  const options = {
    provider: selection.provider,
    model: selection.model,
    messages: [{
      role: 'user',
      content: [{ type: 'text', text: buildPrepPrompt({ records, metadata }) }],
    }],
    system: SYSTEM_PROMPT,
    signal: controller.signal,
  }
  if (typeof selection.reasoningEffort === 'string' && selection.reasoningEffort !== '') {
    options.reasoningEffort = selection.reasoningEffort
  }

  let streamedText = ''
  let blockText = ''
  let failure = null
  try {
    for await (const chunk of llm.stream(options)) {
      if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
        streamedText += chunk.text
      } else if (
        chunk.type === 'block-end'
        && chunk.block !== null
        && typeof chunk.block === 'object'
        && chunk.block.type === 'text'
        && typeof chunk.block.text === 'string'
      ) {
        blockText += chunk.block.text
      } else if (chunk.type === 'finish' && (chunk.reason.kind === 'error' || chunk.reason.kind === 'aborted')) {
        failure = chunk.reason.failure
      }
    }
  } catch (error) {
    if (timedOut) {
      throw new PrepGenerationError('生成备课方案超时，请稍后重试。', { cause: error })
    }
    throw new PrepGenerationError('生成备课方案失败，请稍后重试。', { cause: error })
  } finally {
    clearTimeout(timer)
  }

  if (timedOut) throw new PrepGenerationError('生成备课方案超时，请稍后重试。')
  if (failure !== null) {
    const error = new PrepGenerationError('生成备课方案失败，请稍后重试。')
    error.code = failure.code
    throw error
  }

  const text = streamedText !== '' ? streamedText : blockText
  if (text.trim() === '') throw new PrepGenerationError('模型没有返回备课方案。')
  return parseSections(text)
}
