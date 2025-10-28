export function createFilterExpression(search: string): string | undefined {
  const normalized = normalizeSearch(search)
  if (!normalized) {
    return undefined
  }

  return normalized
}

function normalizeSearch(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ')
}
