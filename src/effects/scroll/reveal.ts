/**
 * Reveal Effect
 * Animate elements when they enter the viewport
 * 
 * @module effects/scroll/reveal
 * @version 1.2.0
 */

import { SparkBaseOptions, SparkEffectResult } from '../../core/types'
import { mergeOptions, shouldAnimate, createSimpleEffectResult } from '../../core/engine'
import { shouldReduceMotion } from '../../core/a11y'
import { isBrowser, generateAnimationId } from '../../core/utils'

// ============================================================================
// TYPES
// ============================================================================

export interface SparkRevealOptions extends SparkBaseOptions {
    /** Animation type. Default: 'fade-up' */
    animation?: 'fade' | 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom' | 'flip'

    /** Animation duration in ms. Default: 600 */
    duration?: number

    /** Animation delay in ms. Default: 0 */
    delay?: number

    /** Viewport threshold (0-1). Default: 0.2 */
    threshold?: number

    /** Easing function. Default: 'ease-out' */
    easing?: string

    /** Distance for slide animations in px. Default: 40 */
    distance?: number

    /** Only animate once. Default: true */
    once?: boolean

    /** Reset animation when leaving viewport. Default: false */
    reset?: boolean

    /** Root margin for intersection observer. Default: '0px' */
    rootMargin?: string
}

// ============================================================================
// CONSTANTS
// ============================================================================

const REVEAL_DEFAULTS: Partial<SparkRevealOptions> = {
    animation: 'fade-up',
    duration: 600,
    delay: 0,
    threshold: 0.2,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    distance: 40,
    once: true,
    reset: false,
    rootMargin: '0px',
}

// State tracking for observed elements
const observedElements = new WeakMap<Element, {
    observer: IntersectionObserver
    revealed: boolean
}>()

// ============================================================================
// REVEAL EFFECT
// ============================================================================

export function reveal(options?: SparkRevealOptions): SparkEffectResult {
    const merged = mergeOptions(options, REVEAL_DEFAULTS) as Required<SparkRevealOptions>

    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-reveal-static',
        })
    }

    const animationId = generateAnimationId('reveal')
    const className = `spark-reveal-${animationId}`

    injectRevealStyles(className, merged)

    // Setup function called when element is added to DOM
    const setup = (element: HTMLElement) => {
        if (!isBrowser() || observedElements.has(element)) return

        // Set initial hidden state
        element.classList.add(`${className}-hidden`)

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const state = observedElements.get(element)
                    if (!state) return

                    if (entry.isIntersecting) {
                        // Element entered viewport - reveal
                        setTimeout(() => {
                            element.classList.remove(`${className}-hidden`)
                            element.classList.add(`${className}-visible`)
                            state.revealed = true

                            // Disconnect if only animating once
                            if (merged.once) {
                                observer.disconnect()
                            }
                        }, merged.delay)
                    } else if (!merged.once && state.revealed && merged.reset) {
                        // Element left viewport - reset
                        element.classList.remove(`${className}-visible`)
                        element.classList.add(`${className}-hidden`)
                        state.revealed = false
                    }
                })
            },
            {
                threshold: merged.threshold,
                rootMargin: merged.rootMargin,
            }
        )

        observedElements.set(element, { observer, revealed: false })
        observer.observe(element)
    }

    const cleanup = (element?: HTMLElement) => {
        if (element) {
            const state = observedElements.get(element)
            if (state) {
                state.observer.disconnect()
                observedElements.delete(element)
            }
        }
    }

    // Use MutationObserver to detect when elements with this class are added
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

function injectRevealStyles(className: string, options: Required<SparkRevealOptions>): void {
    if (!isBrowser()) return

    const styleId = `spark-reveal-style-${className}`
    if (document.getElementById(styleId)) return

    const { animation, duration, easing, distance } = options

    // Define initial (hidden) and final (visible) states based on animation type
    let hiddenTransform = ''
    let hiddenOpacity = '0'

    switch (animation) {
        case 'fade':
            hiddenTransform = 'none'
            break
        case 'fade-up':
            hiddenTransform = `translateY(${distance}px)`
            break
        case 'fade-down':
            hiddenTransform = `translateY(-${distance}px)`
            break
        case 'fade-left':
            hiddenTransform = `translateX(${distance}px)`
            break
        case 'fade-right':
            hiddenTransform = `translateX(-${distance}px)`
            break
        case 'zoom':
            hiddenTransform = 'scale(0.8)'
            break
        case 'flip':
            hiddenTransform = 'perspective(1000px) rotateX(-90deg)'
            break
    }

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `
.${className} {
    will-change: transform, opacity;
}

.${className}-hidden {
    opacity: ${hiddenOpacity};
    ${hiddenTransform !== 'none' ? `transform: ${hiddenTransform};` : ''}
    transition: none;
}

.${className}-visible {
    opacity: 1;
    transform: none;
    transition: opacity ${duration}ms ${easing}, transform ${duration}ms ${easing};
}

.spark-reveal-static {
    /* Already visible */
    opacity: 1;
    transform: none;
}

@media (prefers-reduced-motion: reduce) {
    .${className}-hidden,
    .${className}-visible {
        transition: opacity 200ms ease !important;
        transform: none !important;
    }
}
`
    document.head.appendChild(style)
}

export default reveal
