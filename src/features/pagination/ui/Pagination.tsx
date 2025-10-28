import { Button } from '@/shared/ui/button'
import styles from './Pagination.module.scss'

export interface PaginationProps {
  page: number
  totalPages: number
  totalItems: number
  onChange: (page: number) => void
  disabled?: boolean
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  onChange,
  disabled,
}: PaginationProps) {
  const isPrevDisabled = disabled || page <= 1
  const isNextDisabled = disabled || page >= totalPages || totalPages === 0

  const safePage = totalPages === 0 ? 0 : Math.min(page, totalPages)

  return (
    <div className={styles.pagination}>
      <span className={styles.info}>
        Страница: {safePage} из {totalPages} ({totalItems} элементов)
      </span>
      <div className={styles.buttons}>
        <Button
          type="button"
          variant="secondary"
          disabled={isPrevDisabled}
          onClick={() => onChange(Math.max(1, page - 1))}
        >
          Предыдущая
        </Button>
        <Button
          type="button"
          variant="primary"
          disabled={isNextDisabled}
          onClick={() => onChange(Math.min(totalPages, page + 1))}
        >
          Следующая
        </Button>
      </div>
    </div>
  )
}
