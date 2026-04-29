import classNames from 'classnames'
import {
  forwardRef,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'
import { useControllableState } from '../../hooks/useControllableState'
import styles from './Carousel.module.scss'

export interface CarouselItem {
  key: string
  content: ReactNode
  label: string
}

export interface CarouselProps extends HTMLAttributes<HTMLDivElement> {
  items: CarouselItem[]
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  ariaLabel?: string
  loop?: boolean
  showIndicators?: boolean
  showStatus?: boolean
}

export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(function Carousel(
  {
    items,
    value,
    defaultValue = 0,
    onValueChange,
    ariaLabel = 'Carousel',
    loop = true,
    showIndicators = true,
    showStatus = true,
    className,
    ...props
  },
  ref,
) {
  const [activeIndex, setActiveIndex] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  })

  const lastIndex = Math.max(items.length - 1, 0)
  const currentIndex = Math.min(activeIndex, lastIndex)
  const currentItem = items[currentIndex]

  const goToIndex = (nextIndex: number) => {
    if (items.length === 0) {
      return
    }

    const normalizedIndex = loop
      ? (nextIndex + items.length) % items.length
      : Math.min(Math.max(nextIndex, 0), lastIndex)

    setActiveIndex(normalizedIndex)
  }

  const handlePrevious = () => goToIndex(currentIndex - 1)
  const handleNext = () => goToIndex(currentIndex + 1)

  const handleIndicatorClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    const nextValue = Number(event.currentTarget.dataset.index)

    if (Number.isNaN(nextValue)) {
      return
    }

    goToIndex(nextValue)
  }

  if (items.length === 0) {
    return null
  }

  return (
    <section ref={ref} className={classNames(styles.carousel, className)} aria-label={ariaLabel} {...props}>
      <div className={styles.viewport} aria-live="polite">
        <div className={styles.slide} key={currentItem.key}>
          {currentItem.content}
        </div>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.navButton}
          onClick={handlePrevious}
          disabled={!loop && currentIndex === 0}
          aria-label="Previous slide"
        >
          <span aria-hidden="true">←</span>
        </button>

        {showIndicators ? (
          <div className={styles.indicators} aria-label={`${ariaLabel} pagination`}>
            {items.map((item, index) => (
              <button
                key={item.key}
                type="button"
                data-index={index}
                aria-label={`Go to ${item.label}`}
                aria-pressed={index === currentIndex}
                className={classNames(styles.indicator, { [styles.active]: index === currentIndex })}
                onClick={handleIndicatorClick}
              />
            ))}
          </div>
        ) : null}

        <button
          type="button"
          className={styles.navButton}
          onClick={handleNext}
          disabled={!loop && currentIndex === lastIndex}
          aria-label="Next slide"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {showStatus ? (
        <div className={styles.status} aria-hidden="true">
          {currentIndex + 1} of {items.length} · {currentItem.label}
        </div>
      ) : null}
    </section>
  )
})
