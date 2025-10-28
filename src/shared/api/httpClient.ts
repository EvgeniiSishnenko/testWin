import { appConfig } from '@/shared/config/env'

export class HttpError extends Error {
  status: number
  data?: unknown

  constructor(message: string, status: number, data?: unknown) {
    super(message)
    this.status = status
    this.data = data
  }
}

type RequestParams = Record<string, string | number | boolean | undefined>

interface RequestOptions {
  signal?: AbortSignal
  params?: RequestParams
}

export async function httpGet<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const url = createUrl(path, options.params)

  const headers = new Headers({
    Accept: 'application/json',
  })

  const authHeader = createAuthHeader(
    appConfig.api.username,
    appConfig.api.password,
  )

  if (authHeader) {
    headers.set('Authorization', authHeader)
  }

  const response = await fetch(url, {
    method: 'GET',
    headers,
    signal: options.signal,
  })

  const text = await response.text()

  const data = text ? safeJsonParse(text) : null

  if (!response.ok) {
    const message =
      (typeof data === 'object' && data && 'errors' in data
        ? (data as { errors: string }).errors
        : undefined) ||
      (typeof data === 'object' && data && 'status' in data
        ? (data as { status: string }).status
        : undefined) ||
      `Request failed with status ${response.status}`

    throw new HttpError(message, response.status, data ?? undefined)
  }

  return data as T
}

function createUrl(path: string, params: RequestParams | undefined): string {
  const base = appConfig.api.baseUrl.endsWith('/')
    ? appConfig.api.baseUrl
    : `${appConfig.api.baseUrl}/`

  const url = new URL(path.replace(/^\//, ''), base)

  if (params) {
    const searchParams = new URLSearchParams()

    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null) return
      searchParams.set(key, String(value))
    })

    if ([...searchParams].length > 0) {
      url.search = searchParams.toString()
    }
  }

  return url.toString()
}

function safeJsonParse(text: string) {
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function createAuthHeader(username?: string, password?: string): string | undefined {
  if (!username || !password) {
    return undefined
  }

  const raw = `${username}:${password}`

  if (typeof globalThis.btoa === 'function') {
    return `Basic ${globalThis.btoa(raw)}`
  }

  const bufferLike = (globalThis as { Buffer?: { from(input: string, encoding: string): { toString(encoding: string): string } } }).Buffer

  if (bufferLike) {
    return `Basic ${bufferLike.from(raw, 'utf-8').toString('base64')}`
  }

  return undefined
}
