import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { fetchStockCollection, type StockItem } from '@/entities/stock'
import { createFilterExpression } from '@/entities/stock/lib'
import { HttpError } from '@/shared/api/httpClient'

export interface CatalogueQuery {
  page: number
  pageSize: number
  search: string
}

export interface UseStockCatalogueResult {
  items: StockItem[]
  totalItems: number
  isLoading: boolean
  error: string | null
  totalPages: number
  isSearchMode: boolean
  retry: () => void
}

export function useStockCatalogue({
  page,
  pageSize,
  search,
}: CatalogueQuery): UseStockCatalogueResult {
  const [items, setItems] = useState<StockItem[]>([])
  const [totalItems, setTotalItems] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const abortRef = useRef<AbortController | null>(null)

  const isSearchMode = Boolean(search.trim())

  const load = useCallback(async () => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setIsLoading(true)
    setError(null)

    try {
      const skip = (page - 1) * pageSize
      const filter = createFilterExpression(search)

      const response = await fetchStockCollection({
        skip,
        take: pageSize,
        filter,
        signal: controller.signal,
      })

      if (controller.signal.aborted) return

      setItems(response.items)
      setTotalItems(response.totalItems)
      setIsLoading(false)
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        return
      }

      setIsLoading(false)
      setError(formatError(err))
    }
  }, [page, pageSize, search])

  useEffect(() => {
    load()

    return () => abortRef.current?.abort()
  }, [load])

  const retry = useCallback(() => {
    load()
  }, [load])

  const totalPages = useMemo(() => {
    if (totalItems === 0 || pageSize === 0) {
      return 0
    }

    return Math.ceil(totalItems / pageSize)
  }, [totalItems, pageSize])

  return {
    items,
    totalItems,
    isLoading,
    error,
    totalPages,
    isSearchMode,
    retry,
  }
}

function formatError(error: unknown): string {
  if (error instanceof HttpError) {
    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Не удалось получить данные. Попробуйте ещё раз.'
}
