/**
 * Parallax Effect
 * Creates depth illusion based on scroll or mouse position
 * 
 * @module effects/motion/parallax
 * @version 1.2.0
 */

import { SparkBaseOptions, SparkEffectResult } from '../../core/types'
import { mergeOptions, shouldAnimate, createSimpleEffectResult } from '../../core/engine'
import { configManager } from '../../core/config'
import { throttle, clamp, isBrowser, mapRange } from '../../core/utils'
import { shouldReduceMotion } from '../../core/a11y'

// ============================================================================
// TYPES
// ============================================================================

export interface SparkParallaxOptions extends SparkBaseOptions {
    /** Parallax depth/intensity (0-1). Higher = more movement. Default: 0.5 */
    depth?: number

    /** Direction of movement: 'vertical' | 'horizontal' | 'both'. Default: 'vertical' */
    direction?: 'vertical' | 'horizontal' | 'both'

    /** Trigger type: 'scroll' | 'mouse'. Default: 'scroll' */
    trigger?: 'scroll' | 'mouse'

    /** Reverse direction. Default: false */
    reverse?: boolean

    /** Smooth factor (higher = smoother). Default: 10 */
    smoothness?: number

    /** Maximum offset in pixels. Default: 100 */
    maxOffset?: number

    /** Use 3D transforms for GPU acceleration. Default: true */
    use3D?: boolean
}

interface ParallaxState {
    currentX: number
    currentY: number
    targetX: number
    targetY: number
    animationFrame: number | null
}

// ============================================================================
// CONSTANTS
// ============================================================================

const PARALLAX_DEFAULTS: Partial<SparkParallaxOptions> = {
    depth: 0.5,
    direction: 'vertical',
    trigger: 'scroll',
    reverse: false,
    smoothness: 10,
    maxOffset: 100,
    use3D: true,
}

// ============================================================================
// PARALLAX EFFECT
// ============================================================================

export function parallax(options?: SparkParallaxOptions): SparkEffectResult {
    const merged = mergeOptions(options, PARALLAX_DEFAULTS) as Required<SparkParallaxOptions>
    const config = configManager.get()

    // Check if we should animate
    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-parallax-static',
        })
    }

    // State for each element
    const stateMap = new WeakMap<Element, ParallaxState>()

    // Generate unique class name
    const className = `spark-parallax-${Date.now().toString(36)}`

    // Inject base styles
    injectParallaxStyles(className, merged)

    // Scroll handler for scroll-based parallax
    const handleScroll = throttle(() => {
        if (!isBrowser()) return

        const elements = document.querySelectorAll(`.${className}`)
        const scrollY = window.scrollY
        const windowHeight = window.innerHeight

        elements.forEach((element) => {
            const el = element as HTMLElement
            const rect = el.getBoundingClientRect()
            const elementCenter = rect.top + rect.height / 2
            const viewportCenter = windowHeight / 2

            // Calculate progress (-1 to 1, 0 when centered)
            const progress = (elementCenter - viewportCenter) / windowHeight
            const clampedProgress = clamp(progress, -1, 1)

            // Calculate offset
            const direction = merged.reverse ? -1 : 1
            const offset = clampedProgress * merged.maxOffset * merged.depth * direction

            // Get or create state
            let state = stateMap.get(el)
            if (!state) {
                state = { currentX: 0, currentY: 0, targetX: 0, targetY: 0, animationFrame: null }
                stateMap.set(el, state)
            }

            // Set target based on direction
            if (merged.direction === 'vertical' || merged.direction === 'both') {
                state.targetY = offset
            }
            if (merged.direction === 'horizontal' || merged.direction === 'both') {
                state.targetX = offset * 0.5 // Less horizontal movement
            }

            // Start smooth animation
            animateParallax(el, state, merged)
        })
    }, 16) // ~60fps

    // Mouse handler for mouse-based parallax
    const handleMouseMove = throttle((event: MouseEvent) => {
        if (!isBrowser()) return

        const elements = document.querySelectorAll(`.${className}`)
        const { clientX, clientY } = event
        const windowWidth = window.innerWidth
        const windowHeight = window.innerHeight

        // Map mouse position to -1 to 1 range
        const normalizedX = mapRange(clientX, 0, windowWidth, -1, 1)
        const normalizedY = mapRange(clientY, 0, windowHeight, -1, 1)

        elements.forEach((element) => {
            const el = element as HTMLElement

            // Get or create state
            let state = stateMap.get(el)
            if (!state) {
                state = { currentX: 0, currentY: 0, targetX: 0, targetY: 0, animationFrame: null }
                stateMap.set(el, state)
            }

            const direction = merged.reverse ? -1 : 1
            const offsetX = normalizedX * merged.maxOffset * merged.depth * direction
            const offsetY = normalizedY * merged.maxOffset * merged.depth * direction

            // Set targets based on direction
            if (merged.direction === 'horizontal' || merged.direction === 'both') {
                state.targetX = offsetX
            }
            if (merged.direction === 'vertical' || merged.direction === 'both') {
                state.targetY = offsetY
            }

            // Start smooth animation
            animateParallax(el, state, merged)
        })
    }, 16)

    // Animation loop for smooth parallax
    function animateParallax(
        element: HTMLElement,
        state: ParallaxState,
        opts: Required<SparkParallaxOptions>
    ): void {
        // Cancel existing animation
        if (state.animationFrame) {
            cancelAnimationFrame(state.animationFrame)
        }

        const animate = () => {
            // Smooth interpolation
            const ease = 1 / opts.smoothness
            state.currentX += (state.targetX - state.currentX) * ease
            state.currentY += (state.targetY - state.currentY) * ease

            // Apply transform
            const x = Math.round(state.currentX * 100) / 100
            const y = Math.round(state.currentY * 100) / 100

            if (opts.use3D) {
                element.style.transform = `translate3d(${x}px, ${y}px, 0)`
            } else {
                element.style.transform = `translate(${x}px, ${y}px)`
            }

            // Continue animation if not settled
            const threshold = 0.01
            if (
                Math.abs(state.targetX - state.currentX) > threshold ||
                Math.abs(state.targetY - state.currentY) > threshold
            ) {
                state.animationFrame = requestAnimationFrame(animate)
            }
        }

        state.animationFrame = requestAnimationFrame(animate)
    }

    // Setup event listeners based on trigger type
    if (isBrowser()) {
        if (merged.trigger === 'scroll') {
            window.addEventListener('scroll', handleScroll, { passive: true })
            // Initial calculation
            requestAnimationFrame(() => handleScroll())
        } else if (merged.trigger === 'mouse') {
            window.addEventListener('mousemove', handleMouseMove, { passive: true })
        }
    }

    // Cleanup function
    const cleanup = () => {
        if (isBrowser()) {
            window.removeEventListener('scroll', handleScroll as EventListener)
            window.removeEventListener('mousemove', handleMouseMove as EventListener)
        }

        // Clean up animation frames
        const elements = document.querySelectorAll(`.${className}`)
        elements.forEach((element) => {
            const state = stateMap.get(element)
            if (state?.animationFrame) {
                cancelAnimationFrame(state.animationFrame)
            }
        })
    }

    return createSimpleEffectResult({
        className,
        style: {
            willChange: config.gpuAcceleration ? 'transform' : 'auto',
        },
        cleanup,
    })
}

// ============================================================================
// STYLE INJECTION
// ============================================================================

function injectParallaxStyles(className: string, options: Required<SparkParallaxOptions>): void {
    if (!isBrowser()) return

    const styleId = `spark-parallax-${className}`
    if (document.getElementById(styleId)) return

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `
.${className} {
    will-change: transform;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    transform-style: preserve-3d;
}

.spark-parallax-static {
    /* Fallback for reduced motion */
}

@media (prefers-reduced-motion: reduce) {
    .${className} {
        transform: none !important;
        will-change: auto;
    }
}
`
    document.head.appendChild(style)
}

export default parallax
