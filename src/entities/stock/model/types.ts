export interface StockItem {
  code: string | null
  title: string | null
  manufacturer: string | null
  description: string | null
  price: string | null
  stock: number
}

export interface StockCollectionResponse {
  result: {
    totalItems: number
    items: StockItem[]
  }
  status: string
  requestId: string
}

export interface StockCollection {
  totalItems: number
  items: StockItem[]
}

