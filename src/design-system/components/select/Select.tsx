import classNames from 'classnames'
import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { useControllableState } from '../../hooks/useControllableState'
import { composeRefs } from '../../utils/composeRefs'
import styles from './Select.module.scss'

export interface SelectOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export interface SelectProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue' | 'value'> {
  label?: ReactNode
  helperText?: ReactNode
  error?: ReactNode
  placeholder?: string
  options: SelectOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  searchable?: boolean
  name?: string
  disabled?: boolean
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    label,
    helperText,
    error,
    placeholder = 'Select an option',
    options,
    value,
    defaultValue = null,
    onValueChange,
    searchable = true,
    name,
    disabled,
    className,
    ...props
  },
  forwardedRef,
) {
  const autoId = useId()
  const selectId = props.id ?? autoId
  const listboxId = `${selectId}-listbox`
  const helperId = helperText ? `${selectId}-helper` : undefined
  const errorId = error ? `${selectId}-error` : undefined

  const [selectedValue, setSelectedValue] = useControllableState<string | null>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [highlightedIndex, setHighlightedIndex] = useState(0)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const searchRef = useRef<HTMLInputElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  const selectedOption = options.find((option) => option.value === selectedValue)

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!searchable || normalizedQuery.length === 0) {
      return options
    }

    return options.filter((option) => {
      const haystack = `${option.label} ${option.description ?? ''}`.toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [options, query, searchable])

  useEffect(() => {
    if (!open) {
      return
    }

    const activeIndex = filteredOptions.findIndex((option) => option.value === selectedValue)
    setHighlightedIndex(activeIndex >= 0 ? activeIndex : 0)
  }, [filteredOptions, open, selectedValue])

  useEffect(() => {
    if (!open) {
      return
    }

    const handleOutsidePointerDown = (event: globalThis.MouseEvent) => {
      const target = event.target as Node
      if (!menuRef.current?.contains(target) && !triggerRef.current?.contains(target)) {
        setOpen(false)
      }
    }

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handleOutsidePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsidePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }

    if (searchable) {
      searchRef.current?.focus()
    }
  }, [open, searchable])

  const selectValue = (nextValue: string) => {
    setSelectedValue(nextValue)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
    setHighlightedIndex(0)
  }

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (disabled) {
      return
    }

    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setOpen(true)
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
    }
  }

  const handleSearchKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (filteredOptions.length === 0) {
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlightedIndex((current) => Math.min(current + 1, filteredOptions.length - 1))
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlightedIndex((current) => Math.max(current - 1, 0))
    }

    if (event.key === 'Home') {
      event.preventDefault()
      setHighlightedIndex(0)
    }

    if (event.key === 'End') {
      event.preventDefault()
      setHighlightedIndex(filteredOptions.length - 1)
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      const option = filteredOptions[highlightedIndex]
      if (option && !option.disabled) {
        selectValue(option.value)
      }
    }
  }

  return (
    <div className={classNames(styles.field, className)} {...props}>
      {label ? (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      ) : null}
      <input type="hidden" name={name} value={selectedOption?.value ?? ''} />
      <button
        ref={composeRefs(triggerRef, forwardedRef)}
        id={selectId}
        type="button"
        className={classNames(styles.trigger, {
          [styles.open]: open,
          [styles.invalid]: Boolean(error),
        })}
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-invalid={error ? true : undefined}
        aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className={classNames(styles.value, { [styles.placeholder]: !selectedOption })}>
          {selectedOption?.label ?? placeholder}
        </span>
        <span aria-hidden="true" className={styles.chevron}>
          ▾
        </span>
      </button>
      {open ? (
        <div ref={menuRef} className={styles.popover}>
          {searchable ? (
            <input
              ref={searchRef}
              className={styles.search}
              type="search"
              placeholder="Search options"
              value={query}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
            />
          ) : null}
          <div id={listboxId} role="listbox" className={styles.listbox} aria-label={typeof label === 'string' ? label : undefined}>
            {filteredOptions.length === 0 ? (
              <div className={styles.empty}>No options match your search.</div>
            ) : (
              filteredOptions.map((option, index) => {
                const isSelected = option.value === selectedValue
                const isHighlighted = index === highlightedIndex

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={classNames(styles.option, {
                      [styles.selected]: isSelected,
                      [styles.highlighted]: isHighlighted,
                      [styles.disabled]: option.disabled,
                    })}
                    disabled={option.disabled}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    onClick={() => selectValue(option.value)}
                  >
                    <span className={styles.optionLabel}>{option.label}</span>
                    {option.description ? (
                      <span className={styles.optionDescription}>{option.description}</span>
                    ) : null}
                  </button>
                )
              })
            )}
          </div>
        </div>
      ) : null}
      {helperText ? <div id={helperId} className={styles.helper}>{helperText}</div> : null}
      {error ? (
        <div id={errorId} className={styles.error} role="alert">
          {error}
        </div>
      ) : null}
    </div>
  )
})