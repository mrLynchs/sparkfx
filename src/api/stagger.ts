/**
 * Stagger API
 * Apply effects with staggered delays
 * 
 * @module api/stagger
 * @version 1.2.0
 */

import { SparkEffectResult } from '../core/types'
import { isBrowser, safeQuerySelectorAll } from '../core/utils'

// ============================================================================
// TYPES
// ============================================================================

export interface StaggerOptions {
    /** Delay between each element in ms. Default: 100 */
    delay?: number

    /** Starting delay in ms. Default: 0 */
    startDelay?: number

    /** Stagger direction: 'normal' | 'reverse' | 'random'. Default: 'normal' */
    direction?: 'normal' | 'reverse' | 'random'

    /** Easing for delay progression. Default: 'linear' */
    easing?: 'linear' | 'ease-in' | 'ease-out'

    /** Callback when all animations start */
    onStart?: () => void

    /** Callback for each element animation */
    onElementStart?: (element: HTMLElement, index: number) => void

    /** Callback when all animations complete */
    onComplete?: () => void
}

export interface StaggerController {
    /** Start the stagger animation */
    play: () => void

    /** Cancel all pending animations */
    cancel: () => void

    /** Get elements being animated */
    getElements: () => HTMLElement[]
}

// ============================================================================
// STAGGER
// ============================================================================

/**
 * Apply effect with staggered timing to multiple elements
 * 
 * @example
 * const staggered = stagger('.card', spark.reveal(), { delay: 100 })
 * staggered.play()
 */
export function stagger(
    selector: string | HTMLElement[],
    effect: SparkEffectResult,
    options: StaggerOptions = {}
): StaggerController {
    const opts = {
        delay: 100,
        startDelay: 0,
        direction: 'normal' as const,
        easing: 'linear' as const,
        ...options,
    }

    let elements: HTMLElement[] = []
    let timeoutIds: ReturnType<typeof setTimeout>[] = []
    let started = false

    // Get elements
    const getElements = (): HTMLElement[] => {
        if (!isBrowser()) return []

        if (Array.isArray(selector)) {
            elements = selector
        } else {
            elements = safeQuerySelectorAll<HTMLElement>(selector)
        }

        // Apply direction
        if (opts.direction === 'reverse') {
            elements = [...elements].reverse()
        } else if (opts.direction === 'random') {
            elements = [...elements].sort(() => Math.random() - 0.5)
        }

        return elements
    }

    // Calculate delay for each element
    const getDelay = (index: number, total: number): number => {
        const baseDelay = opts.startDelay + (index * opts.delay)

        switch (opts.easing) {
            case 'ease-in':
                // Delays get progressively longer
                return opts.startDelay + Math.pow(index / total, 2) * opts.delay * total
            case 'ease-out':
                // Delays get progressively shorter
                return opts.startDelay + (1 - Math.pow(1 - index / total, 2)) * opts.delay * total
            default:
                return baseDelay
        }
    }

    // Apply effect to element
    const applyEffect = (element: HTMLElement) => {
        if (effect.className) {
            effect.className.split(' ').forEach(cls => {
                if (cls) element.classList.add(cls)
            })
        }

        if (effect.style) {
            Object.entries(effect.style).forEach(([key, value]) => {
                element.style.setProperty(key, String(value))
            })
        }

        // Attach event handlers if needed
        if (effect.onMouseEnter) {
            element.addEventListener('mouseenter', effect.onMouseEnter)
        }
        if (effect.onMouseLeave) {
            element.addEventListener('mouseleave', effect.onMouseLeave)
        }
        if (effect.onMouseMove) {
            element.addEventListener('mousemove', effect.onMouseMove)
        }
        if (effect.onClick) {
            element.addEventListener('click', effect.onClick)
        }
    }

    const play = () => {
        if (started) return
        started = true

        const els = getElements()
        if (els.length === 0) return

        if (opts.onStart) {
            opts.onStart()
        }

        let completedCount = 0

        els.forEach((element, index) => {
            const delay = getDelay(index, els.length)

            const timeoutId = setTimeout(() => {
                applyEffect(element)

                if (opts.onElementStart) {
                    opts.onElementStart(element, index)
                }

                completedCount++

                // Check if all elements have started their animation
                if (completedCount === els.length && opts.onComplete) {
                    opts.onComplete()
                }
            }, delay)

            timeoutIds.push(timeoutId)
        })
    }

    const cancel = () => {
        timeoutIds.forEach(id => clearTimeout(id))
        timeoutIds = []
        started = false
    }

    return {
        play,
        cancel,
        getElements: () => elements,
    }
}

export default stagger
