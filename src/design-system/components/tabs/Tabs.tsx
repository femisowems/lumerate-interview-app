import classNames from 'classnames'
import {
  createContext,
  forwardRef,
  useContext,
  useId,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { useControllableState } from '../../hooks/useControllableState'
import styles from './Tabs.module.scss'

type TabsOrientation = 'horizontal' | 'vertical'

interface TabsContextValue {
  value: string
  setValue: (value: string) => void
  baseId: string
  orientation: TabsOrientation
}

const TabsContext = createContext<TabsContextValue | null>(null)

function useTabsContext(componentName: string) {
  const context = useContext(TabsContext)

  if (!context) {
    throw new Error(`${componentName} must be used within Tabs`)
  }

  return context
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: TabsOrientation
}

function TabsRoot({
  value,
  defaultValue = '',
  onValueChange,
  orientation = 'horizontal',
  className,
  children,
  ...props
}: TabsProps) {
  const baseId = useId()
  const [selectedValue, setSelectedValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  })

  return (
    <TabsContext.Provider
      value={{
        value: selectedValue,
        setValue: setSelectedValue,
        baseId,
        orientation,
      }}
    >
      <div className={classNames(styles.root, className)} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  )
}

interface TabsListProps extends HTMLAttributes<HTMLDivElement> {}

function TabsList({ className, ...props }: TabsListProps) {
  const { orientation } = useTabsContext('Tabs.List')

  return <div role="tablist" aria-orientation={orientation} className={classNames(styles.list, className)} {...props} />
}

interface TabsTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
}

function TabsTrigger({ value, className, onClick, onKeyDown, children, ...props }: TabsTriggerProps) {
  const { value: selectedValue, setValue, baseId, orientation } = useTabsContext('Tabs.Trigger')
  const isSelected = selectedValue === value
  const tabId = `${baseId}-tab-${value}`
  const panelId = `${baseId}-panel-${value}`

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const tabList = event.currentTarget.closest('[role="tablist"]')
    const tabs = tabList ? Array.from(tabList.querySelectorAll<HTMLButtonElement>('[role="tab"]')) : []
    const currentIndex = tabs.indexOf(event.currentTarget)

    const moveFocus = (nextIndex: number) => {
      const nextTab = tabs[nextIndex]
      const nextValue = nextTab?.dataset.tabsValue

      if (nextTab && nextValue) {
        setValue(nextValue)
        nextTab.focus()
      }
    }

    if (tabs.length > 0) {
      const isHorizontal = orientation === 'horizontal'

      if ((isHorizontal && event.key === 'ArrowRight') || (!isHorizontal && event.key === 'ArrowDown')) {
        event.preventDefault()
        moveFocus((currentIndex + 1) % tabs.length)
      } else if ((isHorizontal && event.key === 'ArrowLeft') || (!isHorizontal && event.key === 'ArrowUp')) {
        event.preventDefault()
        moveFocus((currentIndex - 1 + tabs.length) % tabs.length)
      } else if (event.key === 'Home') {
        event.preventDefault()
        moveFocus(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        moveFocus(tabs.length - 1)
      }
    }

    onKeyDown?.(event)
  }

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setValue(value)
    onClick?.(event)
  }

  return (
    <button
      type="button"
      role="tab"
      id={tabId}
      aria-selected={isSelected}
      aria-controls={panelId}
      data-tabs-value={value}
      tabIndex={isSelected ? 0 : -1}
      className={classNames(styles.trigger, { [styles.active]: isSelected }, className)}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </button>
  )
}

interface TabsPanelProps extends HTMLAttributes<HTMLDivElement> {
  value: string
}

function TabsPanel({ value, className, children, ...props }: TabsPanelProps) {
  const { value: selectedValue, baseId } = useTabsContext('Tabs.Panel')
  const isSelected = selectedValue === value
  const tabId = `${baseId}-tab-${value}`
  const panelId = `${baseId}-panel-${value}`

  return (
    <div
      role="tabpanel"
      id={panelId}
      aria-labelledby={tabId}
      hidden={!isSelected}
      className={classNames(styles.panel, className)}
      {...props}
    >
      {isSelected ? children : null}
    </div>
  )
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Panel: TabsPanel,
})
