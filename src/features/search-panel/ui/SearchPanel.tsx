import { type FormEvent } from 'react'
import { InputField } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import styles from './SearchPanel.module.scss'

export interface SearchPanelProps {
  searchValue: string
  onSearchChange: (value: string) => void
  pageSizeValue: string
  onPageSizeChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
  isLoading?: boolean
  pageSizeError?: string
}

export function SearchPanel({
  searchValue,
  onSearchChange,
  pageSizeValue,
  onPageSizeChange,
  onSubmit,
  disabled,
  isLoading,
  pageSizeError,
}: SearchPanelProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (disabled) return
    onSubmit()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.grid}>
        <InputField
          label="Поиск"
          placeholder="Введите строку поиска"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          compact
          className={styles.searchField}
        />
        <InputField
          label="Кол-во"
          type="number"
          min={1}
          value={pageSizeValue}
          onChange={(event) => onPageSizeChange(event.target.value)}
          disabled={isLoading}
          helperText={pageSizeError}
          error={Boolean(pageSizeError)}
          compact
          className={styles.pageSizeField}
        />
        <Button
          type="submit"
          disabled={disabled || isLoading}
          className={styles.submitButton}
        >
          {isLoading ? 'Загрузка…' : 'Поиск'}
        </Button>
      </div>
    </form>
  )
}
