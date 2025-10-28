import { httpGet } from '@/shared/api/httpClient'
import type {
  StockCollection,
  StockCollectionResponse,
} from '@/entities/stock/model/types'

interface FetchStockCollectionParams {
  skip: number
  take: number
  filter?: string
  orderBy?: string
  orderDirection?: 'asc' | 'desc'
  signal?: AbortSignal
}

export async function fetchStockCollection(
  params: FetchStockCollectionParams,
): Promise<StockCollection> {
  const response = await httpGet<StockCollectionResponse>('/v1/Stock', {
    signal: params.signal,
    params: {
      Skip: params.skip,
      Take: params.take,
      Filter: params.filter,
      OrderBy: params.orderBy,
      OrderDirection: params.orderDirection,
    },
  })

  return {
    totalItems: response.result.totalItems,
    items: response.result.items,
  }
}

