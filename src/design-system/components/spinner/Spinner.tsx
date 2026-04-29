import classNames from 'classnames'
import type { HTMLAttributes } from 'react'
import styles from './Spinner.module.scss'

export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  label?: string
  size?: SpinnerSize
}

export function Spinner({ label = 'Loading', size = 'md', className, ...props }: SpinnerProps) {
  return (
    <span
      className={classNames(styles.spinner, styles[size], className)}
      role="status"
      aria-live="polite"
      aria-label={label}
      {...props}
    >
      <span className={styles.track} aria-hidden="true" />
    </span>
  )
}