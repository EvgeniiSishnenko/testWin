import { useEffect, useMemo, useState } from 'react'
import { SearchPanel } from '@/features/search-panel'
import { Pagination } from '@/features/pagination'
import { StockResults } from '@/widgets/stock-results'
import { appConfig } from '@/shared/config/env'
import { useStockCatalogue } from '../model/useStockCatalogue'
import styles from './StockPage.module.scss'

export function StockPage() {
  const { pagination } = appConfig

  const [searchInput, setSearchInput] = useState('')
  const [pageSizeInput, setPageSizeInput] = useState(
    String(pagination.defaultPageSize),
  )
  const [pageSizeError, setPageSizeError] = useState<string | null>(null)
  const [query, setQuery] = useState({
    search: '',
    page: 1,
    pageSize: pagination.defaultPageSize,
  })

  const catalogue = useStockCatalogue(query)

  const handleSearchSubmit = () => {
    const trimmedSearch = searchInput.trim()
    const parsed = Number(pageSizeInput)

    if (!Number.isFinite(parsed) || parsed <= 0) {
      setPageSizeError('Укажите положительное число')
      return
    }

    if (parsed > pagination.maxPageSize) {
      setPageSizeError(`Не более ${pagination.maxPageSize}`)
      return
    }

    setPageSizeError(null)

    setQuery((prev) => ({
      ...prev,
      search: trimmedSearch,
      pageSize: parsed,
      page: 1,
    }))
  }

  const handlePageChange = (page: number) => {
    setQuery((prev) => ({ ...prev, page }))
  }

  useEffect(() => {
    setPageSizeInput(String(query.pageSize))
  }, [query.pageSize])

  useEffect(() => {
    if (!catalogue.isLoading && catalogue.totalPages > 0 && query.page > catalogue.totalPages) {
      setQuery((prev) => ({ ...prev, page: catalogue.totalPages }))
    }
  }, [catalogue.isLoading, catalogue.totalPages, query.page])

  const paginationDisabled = useMemo(
    () => catalogue.isLoading || Boolean(catalogue.error),
    [catalogue.error, catalogue.isLoading],
  )

  return (
    <div className={styles.page}>
      <div className={styles.controls}>
        <div className={styles.searchWrapper}>
          <SearchPanel
            searchValue={searchInput}
            onSearchChange={setSearchInput}
            pageSizeValue={pageSizeInput}
            onPageSizeChange={setPageSizeInput}
            onSubmit={handleSearchSubmit}
            isLoading={catalogue.isLoading}
            disabled={catalogue.isLoading}
            pageSizeError={pageSizeError ?? undefined}
          />
        </div>
      </div>

      <StockResults
        items={catalogue.items}
        isLoading={catalogue.isLoading}
        error={catalogue.error}
        onRetry={catalogue.retry}
        emptyMessage={
          query.search
            ? 'По вашему запросу ничего не найдено.'
            : 'Нет данных для отображения.'
        }
      />

      {!catalogue.error && (
        <div className={styles.stickyPagination}>
          <div className={styles.stickyPaginationInner}>
            <Pagination
              page={query.page}
              totalPages={catalogue.totalPages}
              totalItems={catalogue.totalItems}
              onChange={handlePageChange}
              disabled={paginationDisabled}
            />
          </div>
        </div>
      )}
    </div>
  )
}
