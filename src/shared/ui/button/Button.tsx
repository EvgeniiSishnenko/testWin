import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { classNames } from '@/shared/lib/classNames'
import styles from './Button.module.scss'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'md' | 'sm'

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = 'primary', size = 'md', fullWidth, className, ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={classNames(
          styles.button,
          variant !== 'primary' && styles[variant],
          size === 'sm' && styles.small,
          fullWidth && styles.fullWidth,
          className,
        )}
        {...rest}
      />
    )
  },
)
