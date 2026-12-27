/** Host half: an authenticated local HTTP endpoint that persists records to per-student files. */
import { randomUUID } from 'node:crypto'
import {
  RecordConflictError,
  RecordValidationError,
  createRecordStore,
  normalizeFeedbackSections,
  normalizeStudentName,
} from './storage.js'
import { PlanGenerationError, generateNextLessonPlan } from './plan.js'
import {
  createPrepStore,
  normalizePrepMetadata,
} from './prep-store.js'
import {
  PrepGenerationError,
  generateLessonPrep,
  selectPrepRecords,
} from './prep.js'
import {
  createAddressBookStore,
  createScheduleStore,
} from './planner-store.js'

/** The web server must be mounted before this route can be registered. */
export const inject = ['webServer']

const ENDPOINT = '/tutor-records'
const PLAN_ENDPOINT = '/tutor-records/plan'
const PREP_ENDPOINT = '/tutor-records/prep'
const PREP_GENERATE_ENDPOINT = '/tutor-records/prep/generate'
const COMMUTE_ENDPOINT = '/tutor-records/commute'
const ADDRESS_BOOK_ENDPOINT = '/tutor-records/address-book'
const SCHEDULE_ENDPOINT = '/tutor-records/schedule'
const MAX_BODY_BYTES = 64 * 1024
const MAX_PREP_BODY_BYTES = 512 * 1024
const MAX_PLANNER_BODY_BYTES = 256 * 1024
const COMMUTE_TIMEOUT_MS = 120_000
const ROUTE_TOOLS = [
  { mode: 'walking', tool: 'map_walking_route' },
  { mode: 'bicycling', tool: 'map_bicycling_route' },
  { mode: 'driving', tool: 'map_driving_route' },
  { mode: 'transit', tool: 'map_transit_route' },
]

function sendJson(response, status, payload) {
  if (response.headersSent) {
    response.end()
    return
  }
  const body = Buffer.from(JSON.stringify(payload), 'utf8')
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': body.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(body)
}

function readJsonBody(request, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    let tooLarge = false

    request.on('data', (chunk) => {
      size += chunk.length
      if (size > maxBytes) {
        tooLarge = true
        chunks.length = 0
        return
      }
      chunks.push(chunk)
    })
    request.on('end', () => {
      if (tooLarge) {
        reject(new RecordValidationError('请求内容过长。'))
        return
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch {
        reject(new RecordValidationError('请求内容不是有效的 JSON。'))
      }
    })
    request.on('error', reject)
  })
}

function resolveDefaultModel(ctx) {
  const llm = ctx.get('llm')
  const defaultModel = ctx.get('agentDefaultModel')
  if (llm === undefined || defaultModel === undefined) return null
  const selection = defaultModel.currentSelection()
  if (
    selection === null
    || typeof selection !== 'object'
    || typeof selection.provider !== 'string'
    || typeof selection.model !== 'string'
    || selection.provider === ''
    || selection.model === ''
  ) {
    return null
  }
  return { llm, selection }
}

/**
 * Build the request handler for the records endpoint.
 * @param store - record store owning the file.
 * @param logger - optional Cordis logger for unexpected failures.
 * @returns a Node request handler.
 */
export function createTutorRecordsHandler(store, logger) {
  return async function tutorRecordsHandler(request, response) {
    try {
      if (request.method === 'GET') {
        sendJson(response, 200, await store.readAll())
        return
      }
      if (request.method === 'POST') {
        const payload = await readJsonBody(request)
        sendJson(response, 201, await store.append(payload))
        return
      }
      if (request.method === 'PUT') {
        const payload = await readJsonBody(request)
        sendJson(response, 200, await store.updateRecord(payload))
        return
      }
      if (request.method === 'DELETE') {
        const payload = await readJsonBody(request)
        sendJson(response, 200, await store.deleteRecord(payload))
        return
      }

      response.writeHead(405, {
        'Allow': 'GET, POST, PUT, DELETE',
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      })
      response.end(JSON.stringify({ error: '只支持 GET、POST、PUT 和 DELETE 请求。' }))
    } catch (error) {
      if (error instanceof RecordConflictError) {
        sendJson(response, 409, { error: error.message })
        return
      }
      if (error instanceof RecordValidationError) {
        sendJson(response, 400, { error: error.message })
        return
      }
      logger?.error?.('[tutor-records] request failed', error)
      sendJson(response, 500, { error: '读取、保存或删除记录失败，请检查文件是否可访问后重试。' })
    }
  }
}

/**
 * Build the handler that generates a short next-lesson plan from feedback.
 * @param ctx - Host plugin context providing the optional model services.
 * @returns a Node request handler for POST /tutor-records/plan.
 */
export function createNextPlanHandler(ctx) {
  return async function nextPlanHandler(request, response) {
    try {
      if (request.method !== 'POST') {
        response.writeHead(405, {
          'Allow': 'POST',
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        })
        response.end(JSON.stringify({ error: '只支持 POST 请求。' }))
        return
      }

      const payload = await readJsonBody(request)
      const feedback = normalizeFeedbackSections(payload)
      const model = resolveDefaultModel(ctx)
      if (model === null) {
        sendJson(response, 503, { error: '当前 DSH 没有可用的默认模型，无法生成下次课计划。' })
        return
      }

      const plan = await generateNextLessonPlan({
        llm: model.llm,
        selection: model.selection,
        feedback,
      })
      sendJson(response, 200, { plan })
    } catch (error) {
      if (error instanceof RecordValidationError) {
        sendJson(response, 400, { error: error.message })
        return
      }
      if (error instanceof PlanGenerationError) {
        ctx.logger?.error?.('[tutor-records] next plan generation failed', error)
        sendJson(response, 502, {
          error: '生成下次课计划失败，请检查当前默认模型是否可用后重试。',
        })
        return
      }
      ctx.logger?.error?.('[tutor-records] next plan request failed', error)
      sendJson(response, 500, { error: '生成下次课计划失败，请稍后重试。' })
    }
  }
}

/**
 * Build the request handler for saved lesson-preparation plans.
 * @param store - preparation store, one JSON file per student.
 * @param logger - optional Cordis logger.
 */
export function createPrepHandler(store, logger) {
  return async function prepHandler(request, response) {
    try {
      if (request.method === 'GET') {
        sendJson(response, 200, await store.readAll())
        return
      }
      if (request.method === 'POST') {
        const payload = await readJsonBody(request, MAX_PREP_BODY_BYTES)
        sendJson(response, 201, await store.save(payload))
        return
      }
      if (request.method === 'PUT') {
        const payload = await readJsonBody(request, MAX_PREP_BODY_BYTES)
        sendJson(response, 200, await store.update(payload))
        return
      }
      if (request.method === 'DELETE') {
        const payload = await readJsonBody(request)
        sendJson(response, 200, await store.remove(payload))
        return
      }
      response.writeHead(405, {
        'Allow': 'GET, POST, PUT, DELETE',
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      })
      response.end(JSON.stringify({ error: '只支持 GET、POST、PUT 和 DELETE 请求。' }))
    } catch (error) {
      if (error instanceof RecordConflictError) {
        sendJson(response, 409, { error: error.message })
        return
      }
      if (error instanceof RecordValidationError) {
        sendJson(response, 400, { error: error.message })
        return
      }
      logger?.error?.('[tutor-records] preparation request failed', error)
      sendJson(response, 500, { error: '读取、保存或删除备课方案失败，请检查文件是否可访问后重试。' })
    }
  }
}

/**
 * Build the handler that reads one student's recent records and generates a
 * structured preparation plan. It does not save the generated result.
 * @param ctx - Host plugin context providing optional model services.
 * @param recordStore - record store used to read recent feedback.
 */
export function createPrepGenerateHandler(ctx, recordStore) {
  return async function prepGenerateHandler(request, response) {
    try {
      if (request.method !== 'POST') {
        response.writeHead(405, {
          'Allow': 'POST',
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        })
        response.end(JSON.stringify({ error: '只支持 POST 请求。' }))
        return
      }

      const payload = await readJsonBody(request)
      if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
        throw new RecordValidationError('请求内容格式不正确。')
      }
      const student = normalizeStudentName(payload.student)
      const metadata = normalizePrepMetadata(payload)
      const snapshot = await recordStore.readAll()
      const entry = snapshot.students.find(item => item.name === student)
      const records = entry === undefined ? [] : selectPrepRecords(entry.records)
      if (records.length === 0) {
        throw new RecordValidationError('该学生还没有可用的上课记录，请先在上课记录中添加反馈。')
      }

      const model = resolveDefaultModel(ctx)
      if (model === null) {
        sendJson(response, 503, { error: '当前 DSH 没有可用的默认模型，无法生成备课方案。' })
        return
      }
      const sections = await generateLessonPrep({
        llm: model.llm,
        selection: model.selection,
        records,
        metadata,
      })
      sendJson(response, 200, {
        ...sections,
        sourceCount: records.length,
        grade: metadata.grade,
        subject: metadata.subject,
        version: metadata.version,
        chapter: metadata.chapter,
      })
    } catch (error) {
      if (error instanceof RecordValidationError) {
        sendJson(response, 400, { error: error.message })
        return
      }
      if (error instanceof PrepGenerationError) {
        ctx.logger?.error?.('[tutor-records] lesson preparation generation failed', error)
        sendJson(response, 502, {
          error: '生成备课方案失败，请检查当前默认模型是否可用后重试。',
        })
        return
      }
      ctx.logger?.error?.('[tutor-records] lesson preparation request failed', error)
      sendJson(response, 500, { error: '生成备课方案失败，请稍后重试。' })
    }
  }
}

function normalizePlace(value, label) {
  if (typeof value !== 'string') throw new RecordValidationError(`请填写${label}。`)
  const normalized = value.replace(/\s+/g, ' ').trim()
  if (normalized === '') throw new RecordValidationError(`请填写${label}。`)
  if (normalized.length > 200) throw new RecordValidationError(`${label}不能超过 200 个字符。`)
  return normalized
}

function numberOrZero(value) {
  return Number.isFinite(value) ? value : 0
}

function optionalText(value) {
  return typeof value === 'string' && value !== '' ? value : ''
}

function needsAmapKeyHint(message) {
  return /amapKey|高德\s*key|高德公交|高德路线/i.test(message)
}

function toolFailureMessage(result, fallback) {
  return result !== null
    && result !== undefined
    && result.error !== null
    && typeof result.error === 'object'
    && typeof result.error.message === 'string'
    && result.error.message.trim() !== ''
    ? result.error.message.trim()
    : fallback
}

function indexToolResults(batch) {
  const results = new Map()
  for (const item of Array.isArray(batch?.results) ? batch.results : []) {
    if (item && typeof item.callId === 'string') results.set(item.callId, item.result)
  }
  return results
}

function geocodeEntryFromResult(result, query) {
  if (result === undefined) {
    return {
      status: 'error',
      query,
      error: '地图工具没有返回地址解析结果。',
      needsAmapKey: false,
      errorCode: '',
    }
  }
  if (result.isError === false) {
    const value = result.value !== null && typeof result.value === 'object' ? result.value : {}
    const location = Array.isArray(value.location)
      && value.location.length >= 2
      && Number.isFinite(value.location[0])
      && Number.isFinite(value.location[1])
      ? [value.location[0], value.location[1]]
      : null
    if (location === null) {
      return {
        status: 'error',
        query,
        error: '地图工具返回了无效的坐标。',
        needsAmapKey: false,
        errorCode: 'INVALID_COORDINATES',
      }
    }
    return {
      status: 'ok',
      query,
      provider: optionalText(value.provider),
      formatted: optionalText(value.formatted),
      location,
      city: optionalText(value.city),
      district: optionalText(value.district),
    }
  }
  const message = toolFailureMessage(result, '地址解析失败。')
  const errorCode = result.error?.info?.code ?? ''
  return {
    status: 'error',
    query,
    error: errorCode === 'UNKNOWN_TOOL'
      ? '未找到地图地址解析工具（map_geocode），请确认 dsh-map-tools 插件已启用并完成加载。'
      : message,
    needsAmapKey: needsAmapKeyHint(message),
    errorCode,
  }
}

function isAdministrativeOnlyGeocode(entry) {
  if (entry === null || entry === undefined || entry.status !== 'ok') return false
  const formatted = optionalText(entry.formatted)
  const city = optionalText(entry.city)
  const district = optionalText(entry.district)
  if (formatted === '') return false
  return (district !== '' && formatted.endsWith(district))
    || (city !== '' && formatted.endsWith(city))
}

function needsCityHint(entry, query) {
  if (!isAdministrativeOnlyGeocode(entry)) return false
  const city = optionalText(entry.city).replace(/市$/u, '')
  return city !== '' && !query.includes(city)
}

/**
 * Build the handler that compares walking, bicycling, driving, and transit by
 * resolving addresses with dsh-map-tools first, then calling the four route
 * tools with coordinates. Amap route failures are reported instead of using a
 * fallback route that could span hundreds of kilometres.
 * @param ctx - Host plugin context providing the optional tools service.
 */
export function createCommuteHandler(ctx) {
  return async function commuteHandler(request, response) {
    try {
      if (request.method !== 'POST') {
        response.writeHead(405, {
          'Allow': 'POST',
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        })
        response.end(JSON.stringify({ error: '只支持 POST 请求。' }))
        return
      }
      const payload = await readJsonBody(request)
      if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
        throw new RecordValidationError('请求内容格式不正确。')
      }
      const origin = normalizePlace(payload.origin, '出发地')
      const destination = normalizePlace(payload.destination, '目的地')
      const tools = ctx.get('tools')
      if (tools === undefined) {
        sendJson(response, 503, { error: '当前 DSH 没有可用的工具服务，无法调用 dsh-map-tools。' })
        return
      }

      const requestId = randomUUID()
      const controller = new AbortController()
      let timedOut = false
      const timer = setTimeout(() => {
        timedOut = true
        controller.abort(new Error('commute evaluation timed out'))
      }, COMMUTE_TIMEOUT_MS)

      try {
        const geocodeCalls = [
          {
            type: 'tool-call',
            id: `${requestId}-geocode-origin`,
            name: 'map_geocode',
            arguments: JSON.stringify({ address: origin }),
          },
          {
            type: 'tool-call',
            id: `${requestId}-geocode-destination`,
            name: 'map_geocode',
            arguments: JSON.stringify({ address: destination }),
          },
        ]
        const geocodeBatch = await tools.execute({ calls: geocodeCalls, signal: controller.signal })
        const geocodeResults = indexToolResults(geocodeBatch)
        let originGeocode = geocodeEntryFromResult(geocodeResults.get(`${requestId}-geocode-origin`), origin)
        let destinationGeocode = geocodeEntryFromResult(
          geocodeResults.get(`${requestId}-geocode-destination`),
          destination,
        )

        // A bare place name can resolve to a same-named administrative area in
        // another city. When the other endpoint is clearly in a different city,
        // retry the low-specificity side with that city as a hint.
        const originNeedsHint = originGeocode.status === 'ok'
          && destinationGeocode.status === 'ok'
          && originGeocode.city !== ''
          && destinationGeocode.city !== ''
          && originGeocode.city !== destinationGeocode.city
          && needsCityHint(originGeocode, origin)
        const destinationNeedsHint = originGeocode.status === 'ok'
          && destinationGeocode.status === 'ok'
          && originGeocode.city !== ''
          && destinationGeocode.city !== ''
          && originGeocode.city !== destinationGeocode.city
          && needsCityHint(destinationGeocode, destination)
        let retry = null
        if (destinationNeedsHint && !originNeedsHint) {
          retry = {
            target: 'destination',
            query: destination,
            city: originGeocode.city,
            id: 'geocode-destination-retry',
          }
        } else if (originNeedsHint && !destinationNeedsHint) {
          retry = {
            target: 'origin',
            query: origin,
            city: destinationGeocode.city,
            id: 'geocode-origin-retry',
          }
        }
        if (retry !== null) {
          const retryInput = `${retry.city}${retry.query}`
          const retryCall = {
            type: 'tool-call',
            id: `${requestId}-${retry.id}`,
            name: 'map_geocode',
            arguments: JSON.stringify({ address: retryInput }),
          }
          const retryBatch = await tools.execute({ calls: [retryCall], signal: controller.signal })
          const retryResult = indexToolResults(retryBatch).get(retryCall.id)
          const retried = geocodeEntryFromResult(retryResult, retry.query)
          if (retried.status === 'ok') {
            retried.hintCity = retry.city
            retried.resolvedQuery = retryInput
          }
          if (retry.target === 'origin') originGeocode = retried
          else destinationGeocode = retried
        }

        const geocode = { origin: originGeocode, destination: destinationGeocode }
        if (originGeocode.status !== 'ok' || destinationGeocode.status !== 'ok') {
          sendJson(response, 200, { origin, destination, geocode, modes: [] })
          return
        }

        const originPoint = `${originGeocode.location[0]},${originGeocode.location[1]}`
        const destinationPoint = `${destinationGeocode.location[0]},${destinationGeocode.location[1]}`
        const routeCalls = ROUTE_TOOLS.map((entry, index) => ({
          type: 'tool-call',
          id: `${requestId}-route-${index}`,
          name: entry.tool,
          arguments: JSON.stringify({ origin: originPoint, destination: destinationPoint }),
        }))
        const routeBatch = await tools.execute({ calls: routeCalls, signal: controller.signal })
        const routeResults = indexToolResults(routeBatch)
        const modes = ROUTE_TOOLS.map((entry, index) => {
          const result = routeResults.get(`${requestId}-route-${index}`)
          if (result === undefined) {
            return { mode: entry.mode, status: 'error', error: '地图工具没有返回结果。', needsAmapKey: false }
          }
          if (result.isError === false) {
            const value = result.value !== null && typeof result.value === 'object' ? result.value : {}
            const provider = optionalText(value.provider)
            const notice = optionalText(value.notice)
            if (provider === 'osrm' && notice !== '') {
              return {
                mode: entry.mode,
                status: 'error',
                error: `高德路线接口报错，已拒绝使用开源回退结果。${notice}`,
                needsAmapKey: needsAmapKeyHint(notice),
                errorCode: 'AMAP_FALLBACK_SUPPRESSED',
              }
            }
            return {
              mode: entry.mode,
              status: 'ok',
              provider,
              distanceM: numberOrZero(value.distanceM),
              durationS: numberOrZero(value.durationS),
              fromName: optionalText(value.fromName),
              toName: optionalText(value.toName),
              notice,
            }
          }
          const message = toolFailureMessage(result, '路线查询失败。')
          const errorCode = result.error?.info?.code ?? ''
          return {
            mode: entry.mode,
            status: 'error',
            error: errorCode === 'UNKNOWN_TOOL'
              ? `未找到 ${entry.tool}，请确认 dsh-map-tools 插件已启用并完成加载。`
              : message,
            needsAmapKey: needsAmapKeyHint(message),
            errorCode,
          }
        })
        sendJson(response, 200, { origin, destination, geocode, modes })
      } catch (error) {
        if (timedOut) {
          sendJson(response, 504, { error: '通勤评估超时，请稍后重试。' })
          return
        }
        if (error && typeof error === 'object' && error.code === 'TOOL_REGISTRY_UNAVAILABLE') {
          sendJson(response, 503, { error: '工具服务暂时不可用，请确认 dsh-map-tools 插件已启用后重试。' })
          return
        }
        throw error
      } finally {
        clearTimeout(timer)
      }
    } catch (error) {
      if (error instanceof RecordValidationError) {
        sendJson(response, 400, { error: error.message })
        return
      }
      ctx.logger?.error?.('[tutor-records] commute evaluation failed', error)
      sendJson(response, 500, { error: '通勤评估失败，请稍后重试。' })
    }
  }
}

/**
 * Build the handler for the local address book (common addresses and
 * per-student addresses).
 * @param store - address book store.
 * @param logger - optional Cordis logger.
 */
export function createAddressBookHandler(store, logger) {
  return async function addressBookHandler(request, response) {
    try {
      if (request.method === 'GET') {
        sendJson(response, 200, await store.read())
        return
      }
      if (request.method === 'PUT') {
        const payload = await readJsonBody(request, MAX_PLANNER_BODY_BYTES)
        sendJson(response, 200, await store.save(payload))
        return
      }
      response.writeHead(405, {
        'Allow': 'GET, PUT',
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      })
      response.end(JSON.stringify({ error: '只支持 GET 和 PUT 请求。' }))
    } catch (error) {
      if (error instanceof RecordValidationError) {
        sendJson(response, 400, { error: error.message })
        return
      }
      logger?.error?.('[tutor-records] address book request failed', error)
      sendJson(response, 500, { error: '读取或保存地址簿失败，请检查文件是否可访问后重试。' })
    }
  }
}

/**
 * Build the handler for the weekly tutoring schedule.
 * @param store - schedule store.
 * @param logger - optional Cordis logger.
 */
export function createScheduleHandler(store, logger) {
  return async function scheduleHandler(request, response) {
    try {
      if (request.method === 'GET') {
        sendJson(response, 200, await store.read())
        return
      }
      if (request.method === 'PUT') {
        const payload = await readJsonBody(request, MAX_PLANNER_BODY_BYTES)
        sendJson(response, 200, await store.save(payload))
        return
      }
      response.writeHead(405, {
        'Allow': 'GET, PUT',
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      })
      response.end(JSON.stringify({ error: '只支持 GET 和 PUT 请求。' }))
    } catch (error) {
      if (error instanceof RecordValidationError) {
        sendJson(response, 400, { error: error.message })
        return
      }
      logger?.error?.('[tutor-records] schedule request failed', error)
      sendJson(response, 500, { error: '读取或保存每周日程失败，请检查文件是否可访问后重试。' })
    }
  }
}

/**
 * Register the record endpoint on the web server.
 * @param ctx - Host plugin context.
 */
export function apply(ctx) {
  const store = createRecordStore()
  const prepStore = createPrepStore()
  const addressBookStore = createAddressBookStore()
  const scheduleStore = createScheduleStore()
  const handler = createTutorRecordsHandler(store, ctx.logger)
  const planHandler = createNextPlanHandler(ctx)
  const prepHandler = createPrepHandler(prepStore, ctx.logger)
  const prepGenerateHandler = createPrepGenerateHandler(ctx, store)
  const commuteHandler = createCommuteHandler(ctx)
  const addressBookHandler = createAddressBookHandler(addressBookStore, ctx.logger)
  const scheduleHandler = createScheduleHandler(scheduleStore, ctx.logger)
  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: ENDPOINT, handler }),
    'tutor-records: local file route',
  )
  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: PLAN_ENDPOINT, handler: planHandler }),
    'tutor-records: next lesson plan route',
  )
  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: PREP_ENDPOINT, handler: prepHandler }),
    'tutor-records: lesson preparation route',
  )
  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: PREP_GENERATE_ENDPOINT, handler: prepGenerateHandler }),
    'tutor-records: lesson preparation generation route',
  )
  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: COMMUTE_ENDPOINT, handler: commuteHandler }),
    'tutor-records: commute evaluation route',
  )
  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: ADDRESS_BOOK_ENDPOINT, handler: addressBookHandler }),
    'tutor-records: address book route',
  )
  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: SCHEDULE_ENDPOINT, handler: scheduleHandler }),
    'tutor-records: weekly schedule route',
  )
}
