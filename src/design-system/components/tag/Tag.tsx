import classNames from 'classnames'
import type { HTMLAttributes, ReactNode } from 'react'
import { Badge, type BadgeTone } from '../badge/Badge'
import styles from './Tag.module.scss'

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  selected?: boolean
  children: ReactNode
}

export function Tag({ tone = 'neutral', selected = false, className, children, ...props }: TagProps) {
  return (
    <Badge
      tone={tone}
      className={classNames(styles.tag, { [styles.selected]: selected }, className)}
      {...props}
    >
      {children}
    </Badge>
  )
}