/**
 * Counter Effect
 * Animating numbers counting up/down when in viewport
 * 
 * @module effects/scroll/counter
 * @version 1.2.0
 */

import { SparkBaseOptions, SparkEffectResult } from '../../core/types'
import { mergeOptions, shouldAnimate, createSimpleEffectResult } from '../../core/engine'
import { shouldReduceMotion } from '../../core/a11y'
import { isBrowser, easings, EasingName } from '../../core/utils'

// ============================================================================
// TYPES
// ============================================================================

export interface SparkCounterOptions extends SparkBaseOptions {
    /** Starting value. Default: 0 */
    from?: number

    /** Target value. Default: 100 */
    to?: number

    /** Animation duration in ms. Default: 2000 */
    duration?: number

    /** Easing function name. Default: 'easeOutQuart' */
    easing?: EasingName

    /** Decimal places to show. Default: 0 */
    decimals?: number

    /** Prefix to add (e.g., '$'). Default: '' */
    prefix?: string

    /** Suffix to add (e.g., '%'). Default: '' */
    suffix?: string

    /** Thousand separator. Default: ',' */
    separator?: string

    /** Viewport threshold (0-1). Default: 0.5 */
    threshold?: number

    /** Only animate once. Default: true */
    once?: boolean
}

// ============================================================================
// CONSTANTS
// ============================================================================

const COUNTER_DEFAULTS: Partial<SparkCounterOptions> = {
    from: 0,
    to: 100,
    duration: 2000,
    easing: 'easeOutQuart',
    decimals: 0,
    prefix: '',
    suffix: '',
    separator: ',',
    threshold: 0.5,
    once: true,
}

// State tracking
const counterStates = new WeakMap<Element, {
    observer: IntersectionObserver
    animated: boolean
    animationFrame: number | null
}>()

// ============================================================================
// COUNTER EFFECT
// ============================================================================

export function counter(options?: SparkCounterOptions): SparkEffectResult {
    const merged = mergeOptions(options, COUNTER_DEFAULTS) as Required<SparkCounterOptions>

    const reducedMotion = shouldReduceMotion()

    // Helper to format number
    const formatNumber = (value: number): string => {
        const fixed = value.toFixed(merged.decimals)
        const [intPart, decPart] = fixed.split('.')

        // Add thousand separators
        const withSeparator = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, merged.separator)

        const formatted = decPart ? `${withSeparator}.${decPart}` : withSeparator
        return `${merged.prefix}${formatted}${merged.suffix}`
    }

    // Animation function
    const animateCounter = (element: HTMLElement) => {
        const state = counterStates.get(element)
        if (!state || (state.animated && merged.once)) return

        // If reduced motion, just set final value
        if (reducedMotion || !shouldAnimate(merged)) {
            element.textContent = formatNumber(merged.to)
            if (state) state.animated = true
            return
        }

        const startTime = performance.now()
        const easingFn = easings[merged.easing] || easings.easeOutQuart

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / merged.duration, 1)

            const easedProgress = easingFn(progress)
            const currentValue = merged.from + (merged.to - merged.from) * easedProgress

            element.textContent = formatNumber(currentValue)

            if (progress < 1) {
                state.animationFrame = requestAnimationFrame(animate)
            } else {
                state.animated = true
                state.animationFrame = null
            }
        }

        state.animationFrame = requestAnimationFrame(animate)
    }

    // Setup function
    const setup = (element: HTMLElement) => {
        if (!isBrowser() || counterStates.has(element)) return

        // Set initial value
        element.textContent = formatNumber(merged.from)

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounter(element)

                        if (merged.once) {
                            observer.disconnect()
                        }
                    }
                })
            },
            { threshold: merged.threshold }
        )

        counterStates.set(element, {
            observer,
            animated: false,
            animationFrame: null,
        })

        observer.observe(element)
    }

    const cleanup = (element?: HTMLElement) => {
        if (element) {
            const state = counterStates.get(element)
            if (state) {
                state.observer.disconnect()
                if (state.animationFrame) {
                    cancelAnimationFrame(state.animationFrame)
                }
                counterStates.delete(element)
            }
        }
    }

    // Setup on mount
    const className = `spark-counter-${Date.now().toString(36)}`

    if (isBrowser()) {
        requestAnimationFrame(() => {
            document.querySelectorAll(`.${className}`).forEach((el) => {
                setup(el as HTMLElement)
            })
        })
    }

    return createSimpleEffectResult({
        className,
        cleanup,
    })
}

export default counter
