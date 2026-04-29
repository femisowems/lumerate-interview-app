import classNames from 'classnames'
import {
  Children,
  createContext,
  useContext,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { Spinner } from '../spinner/Spinner'
import styles from './Table.module.scss'

export type SortDirection = 'asc' | 'desc'

export interface TableSortState {
  key: string
  direction: SortDirection
}

interface TableContextValue {
  columns: number
  sortState?: TableSortState
  onSortChange?: (state: TableSortState) => void
}

const TableContext = createContext<TableContextValue | null>(null)

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  columns: number
  sortState?: TableSortState
  onSortChange?: (state: TableSortState) => void
}

export function Table({ columns, sortState, onSortChange, className, children, ...props }: TableProps) {
  return (
    <TableContext.Provider value={{ columns, sortState, onSortChange }}>
      <div className={styles.tableWrapper}>
        <table className={classNames(styles.table, className)} {...props}>
          {children}
        </table>
      </div>
    </TableContext.Provider>
  )
}

interface TableSectionProps extends HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode
}

function Header({ className, children, ...props }: TableSectionProps) {
  return (
    <thead className={classNames(styles.header, className)} {...props}>
      {children}
    </thead>
  )
}

interface BodyProps extends HTMLAttributes<HTMLTableSectionElement> {
  loading?: boolean
  emptyState?: ReactNode
  loadingLabel?: string
}

function Body({ loading, emptyState, loadingLabel = 'Loading rows', children, ...props }: BodyProps) {
  const context = useContext(TableContext)
  const rowCount = Children.count(children)

  if (loading) {
    return (
      <tbody className={styles.body} {...props}>
        <tr>
          <td colSpan={context?.columns ?? 1} className={styles.stateCell}>
            <div className={styles.state}>
              <Spinner label={loadingLabel} />
              <span>{loadingLabel}</span>
            </div>
          </td>
        </tr>
      </tbody>
    )
  }

  if (rowCount === 0) {
    return (
      <tbody className={styles.body} {...props}>
        <tr>
          <td colSpan={context?.columns ?? 1} className={styles.stateCell}>
            <div className={styles.state}>{emptyState ?? 'No data available.'}</div>
          </td>
        </tr>
      </tbody>
    )
  }

  return (
    <tbody className={styles.body} {...props}>
      {children}
    </tbody>
  )
}

interface RowProps extends HTMLAttributes<HTMLTableRowElement> {
  interactive?: boolean
}

function Row({ interactive = false, className, onKeyDown, onClick, ...props }: RowProps) {
  const handleClick = (event: MouseEvent<HTMLTableRowElement>) => {
    onClick?.(event)
  }

  return (
    <tr
      className={classNames(styles.row, className, { [styles.interactive]: interactive })}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : undefined}
      onClick={handleClick}
      onKeyDown={(event) => {
        if (interactive && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          onClick?.(undefined as unknown as MouseEvent<HTMLTableRowElement>)
        }

        onKeyDown?.(event)
      }}
      {...props}
    />
  )
}

interface CellProps extends HTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'center' | 'right'
}

function Cell({ align = 'left', className, ...props }: CellProps) {
  return <td className={classNames(styles.cell, styles[align], className)} {...props} />
}

interface HeaderCellProps extends HTMLAttributes<HTMLTableCellElement> {
  sortKey?: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
}

function HeaderCell({
  sortable = false,
  sortKey,
  align = 'left',
  className,
  children,
  onClick,
  ...props
}: HeaderCellProps) {
  const context = useContext(TableContext)
  const isSorted = Boolean(sortKey && context?.sortState?.key === sortKey)
  const sortDirection = isSorted ? context?.sortState?.direction : undefined

  const handleSort = () => {
    if (!sortable || !sortKey || !context?.onSortChange) {
      return
    }

    context.onSortChange({
      key: sortKey,
      direction: isSorted && sortDirection === 'asc' ? 'desc' : 'asc',
    })
  }

  return (
    <th
      className={classNames(styles.headerCell, styles[align], className)}
      scope="col"
      aria-sort={isSorted ? (sortDirection === 'asc' ? 'ascending' : 'descending') : undefined}
      onClick={sortable ? undefined : onClick}
      {...props}
    >
      {sortable ? (
        <button type="button" className={styles.sortButton} onClick={handleSort}>
          <span>{children}</span>
          <span className={styles.sortIndicator} aria-hidden="true">
            {isSorted ? (sortDirection === 'asc' ? '↑' : '↓') : '↕'}
          </span>
        </button>
      ) : (
        children
      )}
    </th>
  )
}

Table.Header = Header
Table.Body = Body
Table.Row = Row
Table.Cell = Cell
Table.HeaderCell = HeaderCell