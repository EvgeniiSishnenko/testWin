import type { StockItem } from '@/entities/stock'
import { Button } from '@/shared/ui/button'
import styles from './StockResults.module.scss'

export interface StockResultsProps {
  items: StockItem[]
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  emptyMessage?: string
}

export function StockResults({
  items,
  isLoading,
  error,
  onRetry,
  emptyMessage = 'Ничего не найдено. Попробуйте изменить параметры поиска.',
}: StockResultsProps) {
  if (isLoading) {
    return (
      <div className={styles.empty}>Загрузка данных из сервиса…</div>
    )
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>{error}</p>
        {onRetry && (
          <div className={styles.actions}>
            <Button variant="secondary" onClick={onRetry}>
              Повторить попытку
            </Button>
          </div>
        )}
      </div>
    )
  }

  if (!items.length) {
    return <div className={styles.empty}>{emptyMessage}</div>
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Code</th>
              <th>Title</th>
              <th>Manufacturer</th>
              <th>Description</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const key = `${item.code ?? 'n/a'}-${item.title ?? 'item'}`

              return (
                <tr key={key}>
                  <td>{renderText(item.code)}</td>
                  <td>{renderText(item.title)}</td>
                  <td>{renderText(item.manufacturer)}</td>
                  <td className={styles.description}>
                    {renderText(item.description)}
                  </td>
                  <td>{renderText(item.price)}</td>
                  <td>{item.stock ?? '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {!!items.length && (
        <div className={styles.mobileHeader}>
          Code / Title / Manufacturer / Description / Price / Stock
        </div>
      )}

      <div className={styles.cards}>
        {items.map((item) => {

          return (
            <article className={styles.card} key={`${item.code ?? 'n/a'}-${item.title ?? 'item'}-card`}>
              <div className={styles.cardTitle}>
                {renderText(item.code)} {renderText(item.title)}
              </div>
              <div className={styles.cardRow}>
                <strong>Manufacturer:</strong> {renderText(item.manufacturer)}
              </div>
              <div className={styles.cardRow}>
                <strong>Description:</strong> {renderText(item.description)}
              </div>
              <div className={styles.cardRow}>
                <strong>Price:</strong> {renderText(item.price)} {' | '}{' '}
                <strong>Stock:</strong> {item.stock ?? '—'}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function renderText(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }
  return value
}
