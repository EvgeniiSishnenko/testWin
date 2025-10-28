export type PageTemplate = 'default'

const fallbackApiBaseUrl = 'http://fakestock.everys.com/api'
const fallbackUsername = 'candidate'
const fallbackPassword = 'candidate321'

const mode = import.meta.env.MODE

const apiBaseUrl = String(
  import.meta.env.VITE_API_BASE_URL ?? fallbackApiBaseUrl,
).replace(/\/+$/, '')

const apiUsername =
  import.meta.env.VITE_API_USERNAME ??
  (mode === 'development' ? fallbackUsername : '')

const apiPassword =
  import.meta.env.VITE_API_PASSWORD ??
  (mode === 'development' ? fallbackPassword : '')

const defaultPageSize = Number(
  import.meta.env.VITE_DEFAULT_PAGE_SIZE ?? '10',
)

const maxPageSize = Number(import.meta.env.VITE_MAX_PAGE_SIZE ?? '50')

const template =
  (import.meta.env.VITE_APP_TEMPLATE as PageTemplate | undefined) ?? 'default'

const brandName =
  import.meta.env.VITE_APP_BRAND_NAME ??
  (mode === 'development' ? 'Логотип' : 'Brand')

const brandTagline =
  import.meta.env.VITE_APP_TAGLINE ??
  (mode === 'development' ? 'Слоган' : '')

export const appConfig = {
  api: {
    baseUrl: apiBaseUrl,
    username: apiUsername,
    password: apiPassword,
  },
  pagination: {
    defaultPageSize: Number.isNaN(defaultPageSize) ? 10 : defaultPageSize,
    maxPageSize: Number.isNaN(maxPageSize) ? 50 : maxPageSize,
  },
  template,
  branding: {
    logoText: brandName,
    tagline: brandTagline,
  },
} as const
