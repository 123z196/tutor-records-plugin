/** On-demand generation of a short next-lesson plan from lesson feedback. */

/** Maximum visible length of a generated plan, in Unicode code points. */
export const PLAN_MAX_CHARACTERS = 300

const SYSTEM_PROMPT = [
  '你是一名家教助理。请根据课后反馈，用中文生成一份精简的“下次课计划”。',
  '只输出一段正文，格式为“重点：……；下次：……”。',
  '“重点”写本节课最需要重视的1-2点；“下次”写下次课1-2个具体安排。',
  '总字数不超过300个汉字（含标点）。不要编造反馈中没有的信息。',
  '不要输出标题、项目符号、Markdown、引号或任何解释。',
].join('\n')

/** A model-call failure while generating a plan. */
export class PlanGenerationError extends Error {
  constructor(message, options) {
    super(message, options)
    this.name = 'PlanGenerationError'
  }
}

/**
 * Build the user message carrying the three feedback sections.
 * @param feedback - normalized lesson feedback.
 * @returns the prompt text.
 */
export function buildNextPlanPrompt(feedback) {
  const lines = [
    '请根据以下课后反馈生成下次课计划：',
    `上课内容：${feedback.lessonContent}`,
  ]
  if (typeof feedback.weakPoint === 'string' && feedback.weakPoint !== '') {
    lines.push(`本次薄弱点：${feedback.weakPoint}`)
  }
  if (typeof feedback.lessonStatus === 'string' && feedback.lessonStatus !== '') {
    lines.push(`上课状态：${feedback.lessonStatus}`)
  }
  if (typeof feedback.lessonSummary === 'string' && feedback.lessonSummary !== '') {
    lines.push(`课堂总结：${feedback.lessonSummary}`)
  }
  return lines.join('\n')
}

/**
 * Normalize generated text and enforce the visible-length limit.
 * @param text - raw model text.
 * @returns a compact plan of at most 300 Unicode code points.
 */
export function clampPlanText(text) {
  let value = typeof text === 'string' ? text : ''
  value = value.replace(/\r\n?/g, '\n')
  value = value.replace(/```[a-zA-Z0-9_-]*\s*/g, ' ').replace(/```/g, ' ')
  value = value.replace(/\s+/g, ' ').trim()
  value = value.replace(/^["“”'‘’]+|["“”'‘’]+$/g, '').trim()
  value = value.replace(/^下次课计划[：:]\s*/, '').trim()
  const characters = Array.from(value.normalize('NFC'))
  if (characters.length <= PLAN_MAX_CHARACTERS) return characters.join('')

  const clipped = characters.slice(0, PLAN_MAX_CHARACTERS)
  const stops = new Set(['。', '；', '！', '？', ';', '!', '?'])
  const earliestStop = Math.floor(PLAN_MAX_CHARACTERS / 2)
  for (let index = clipped.length - 1; index >= earliestStop; index -= 1) {
    if (stops.has(clipped[index])) {
      return clipped.slice(0, index + 1).join('').trim()
    }
  }
  return clipped.join('').trim()
}

/**
 * Ask the configured default model for one short next-lesson plan.
 * @param options - LLM service, model selection, feedback, and optional deadline.
 * @returns a compact plan under 300 characters.
 */
export async function generateNextLessonPlan({
  llm,
  selection,
  feedback,
  timeoutMs = 60_000,
}) {
  const controller = new AbortController()
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort(new Error('next lesson plan request timed out'))
  }, timeoutMs)

  const options = {
    provider: selection.provider,
    model: selection.model,
    messages: [{
      role: 'user',
      content: [{ type: 'text', text: buildNextPlanPrompt(feedback) }],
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
      throw new PlanGenerationError('生成下次课计划超时，请稍后重试。', { cause: error })
    }
    throw new PlanGenerationError('生成下次课计划失败，请稍后重试。', { cause: error })
  } finally {
    clearTimeout(timer)
  }

  if (timedOut) {
    throw new PlanGenerationError('生成下次课计划超时，请稍后重试。')
  }
  if (failure !== null) {
    const error = new PlanGenerationError('生成下次课计划失败，请稍后重试。')
    error.code = failure.code
    throw error
  }

  const plan = clampPlanText(streamedText !== '' ? streamedText : blockText)
  if (plan === '') {
    throw new PlanGenerationError('模型没有返回有效的下次课计划。')
  }
  return plan
}
