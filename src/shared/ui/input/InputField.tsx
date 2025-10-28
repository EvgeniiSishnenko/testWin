import { forwardRef, type InputHTMLAttributes } from 'react'
import { classNames } from '@/shared/lib/classNames'
import styles from './InputField.module.scss'

export interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string
  helperText?: string
  error?: boolean
  compact?: boolean
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  function InputField(
    { label, id, helperText, error, className, compact, ...rest },
    ref,
  ) {
    const inputId = id ?? rest.name

    return (
      <label className={classNames(styles.field, className)} htmlFor={inputId}>
        <span className={styles.label}>{label}</span>
        <input
          ref={ref}
          id={inputId}
          className={classNames(
            styles.input,
            error && styles.inputError,
            compact && styles.compact,
          )}
          {...rest}
        />
        {helperText && <span className={styles.helper}>{helperText}</span>}
      </label>
    )
  },
)
