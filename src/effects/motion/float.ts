/**
 * Float Effect
 * Gentle floating animation like an object in water or air
 * 
 * @module effects/motion/float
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

export interface SparkFloatOptions extends SparkBaseOptions {
    /** Float distance in pixels. Default: 10 */
    distance?: number

    /** Animation duration in ms. Default: 3000 */
    duration?: number

    /** Direction: 'vertical' | 'horizontal' | 'diagonal'. Default: 'vertical' */
    direction?: 'vertical' | 'horizontal' | 'diagonal'

    /** Add subtle rotation. Default: true */
    rotate?: boolean

    /** Rotation angle in degrees. Default: 3 */
    rotateAngle?: number

    /** Easing function. Default: 'ease-in-out' */
    easing?: string

    /** Add subtle scale variation. Default: false */
    scale?: boolean

    /** Scale amount (0-1). Default: 0.02 */
    scaleAmount?: number

    /** Random delay offset for multiple elements. Default: false */
    randomDelay?: boolean
}

// ============================================================================
// CONSTANTS
// ============================================================================

const FLOAT_DEFAULTS: Partial<SparkFloatOptions> = {
    distance: 10,
    duration: 3000,
    direction: 'vertical',
    rotate: true,
    rotateAngle: 3,
    easing: 'ease-in-out',
    scale: false,
    scaleAmount: 0.02,
    randomDelay: false,
}

// ============================================================================
// FLOAT EFFECT
// ============================================================================

export function float(options?: SparkFloatOptions): SparkEffectResult {
    const merged = mergeOptions(options, FLOAT_DEFAULTS) as Required<SparkFloatOptions>

    // Check if we should animate
    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-float-static',
        })
    }

    // Generate unique animation name
    const animationId = generateAnimationId('float')

    // Build keyframes based on options
    const keyframes = buildFloatKeyframes(merged)

    // Inject animation
    injectAnimation(animationId, keyframes)

    // Inject styles
    const className = injectFloatStyles(animationId, merged)

    return createSimpleEffectResult({
        className,
        style: {
            willChange: 'transform',
            animationDelay: merged.randomDelay ? `${Math.random() * 1000}ms` : '0ms',
        },
    })
}

// ============================================================================
// KEYFRAME GENERATION
// ============================================================================

function buildFloatKeyframes(options: Required<SparkFloatOptions>): string {
    const { distance, direction, rotate, rotateAngle, scale, scaleAmount } = options

    // Calculate movement based on direction
    let transform0 = ''
    let transform50 = ''
    let transform100 = ''

    switch (direction) {
        case 'vertical':
            transform0 = `translateY(0)`
            transform50 = `translateY(-${distance}px)`
            transform100 = `translateY(0)`
            break
        case 'horizontal':
            transform0 = `translateX(0)`
            transform50 = `translateX(${distance}px)`
            transform100 = `translateX(0)`
            break
        case 'diagonal':
            transform0 = `translate(0, 0)`
            transform50 = `translate(${distance * 0.7}px, -${distance}px)`
            transform100 = `translate(0, 0)`
            break
    }

    // Add rotation if enabled
    if (rotate) {
        transform0 += ` rotate(0deg)`
        transform50 += ` rotate(${rotateAngle}deg)`
        transform100 += ` rotate(0deg)`
    }

    // Add scale if enabled
    if (scale) {
        const scaleUp = 1 + scaleAmount
        transform0 += ` scale(1)`
        transform50 += ` scale(${scaleUp})`
        transform100 += ` scale(1)`
    }

    return `
        0% {
            transform: ${transform0};
        }
        50% {
            transform: ${transform50};
        }
        100% {
            transform: ${transform100};
        }
    `
}

// ============================================================================
// STYLE INJECTION
// ============================================================================

function injectFloatStyles(animationId: string, options: Required<SparkFloatOptions>): string {
    if (!isBrowser()) return `spark-float-${animationId}`

    const className = `spark-float-${animationId}`
    const styleId = `spark-float-style-${animationId}`

    if (document.getElementById(styleId)) return className

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `
.${className} {
    animation: ${animationId} ${options.duration}ms ${options.easing} infinite;
    will-change: transform;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
}

.spark-float-static {
    /* Fallback for reduced motion */
}

@media (prefers-reduced-motion: reduce) {
    .${className} {
        animation: none !important;
    }
}
`
    document.head.appendChild(style)

    return className
}

export default float
