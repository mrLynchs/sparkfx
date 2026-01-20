/**
 * Swing Effect
 * Pendulum-like swinging animation
 * 
 * @module effects/motion/swing
 * @version 1.2.0
 */

import { SparkBaseOptions, SparkEffectResult } from '../../core/types'
import { mergeOptions, shouldAnimate, createSimpleEffectResult } from '../../core/engine'
import { injectAnimation } from '../../core/styles'
import { shouldReduceMotion } from '../../core/a11y'
import { isBrowser, generateAnimationId } from '../../core/utils'

// ============================================================================
// TYPES
// ============================================================================

export interface SparkSwingOptions extends SparkBaseOptions {
    /** Maximum swing angle in degrees. Default: 15 */
    angle?: number

    /** Animation duration in ms. Default: 1000 */
    duration?: number

    /** Transform origin. Default: 'top center' */
    origin?: string

    /** Easing function. Default: 'ease-in-out' */
    easing?: string

    /** Number of swings before stopping. -1 for infinite. Default: -1 */
    count?: number

    /** Damping effect (swings get smaller). Default: false */
    damping?: boolean

    /** Trigger: 'auto' | 'hover'. Default: 'auto' */
    trigger?: 'auto' | 'hover'
}

// ============================================================================
// CONSTANTS
// ============================================================================

const SWING_DEFAULTS: Partial<SparkSwingOptions> = {
    angle: 15,
    duration: 1000,
    origin: 'top center',
    easing: 'ease-in-out',
    count: -1,
    damping: false,
    trigger: 'auto',
}

// ============================================================================
// SWING EFFECT
// ============================================================================

export function swing(options?: SparkSwingOptions): SparkEffectResult {
    const merged = mergeOptions(options, SWING_DEFAULTS) as Required<SparkSwingOptions>

    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-swing-static',
        })
    }

    const animationId = generateAnimationId('swing')
    const keyframes = buildSwingKeyframes(merged)

    injectAnimation(animationId, keyframes)

    const className = injectSwingStyles(animationId, merged)

    return createSimpleEffectResult({
        className,
        style: {
            transformOrigin: merged.origin,
        },
    })
}

function buildSwingKeyframes(options: Required<SparkSwingOptions>): string {
    const { angle, damping } = options

    if (damping) {
        // Damping: swings get smaller over time
        return `
            0% { transform: rotate(0deg); }
            10% { transform: rotate(${angle}deg); }
            20% { transform: rotate(-${angle * 0.8}deg); }
            30% { transform: rotate(${angle * 0.6}deg); }
            40% { transform: rotate(-${angle * 0.4}deg); }
            50% { transform: rotate(${angle * 0.2}deg); }
            60% { transform: rotate(-${angle * 0.1}deg); }
            100% { transform: rotate(0deg); }
        `
    }

    return `
        0% { transform: rotate(0deg); }
        25% { transform: rotate(${angle}deg); }
        50% { transform: rotate(0deg); }
        75% { transform: rotate(-${angle}deg); }
        100% { transform: rotate(0deg); }
    `
}

function injectSwingStyles(animationId: string, options: Required<SparkSwingOptions>): string {
    if (!isBrowser()) return `spark-swing-${animationId}`

    const className = `spark-swing-${animationId}`
    const styleId = `spark-swing-style-${animationId}`

    if (document.getElementById(styleId)) return className

    const iterationCount = options.count === -1 ? 'infinite' : options.count.toString()
    const animationPlayState = options.trigger === 'hover' ? 'paused' : 'running'

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `
.${className} {
    animation: ${animationId} ${options.duration}ms ${options.easing} ${iterationCount};
    animation-play-state: ${animationPlayState};
    transform-origin: ${options.origin};
    will-change: transform;
}

${options.trigger === 'hover' ? `
.${className}:hover {
    animation-play-state: running;
}
` : ''}

@media (prefers-reduced-motion: reduce) {
    .${className} {
        animation: none !important;
    }
}
`
    document.head.appendChild(style)

    return className
}

export default swing
