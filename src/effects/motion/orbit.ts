/**
 * Orbit Effect
 * Elements orbiting around a center point
 * 
 * @module effects/motion/orbit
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

export interface SparkOrbitOptions extends SparkBaseOptions {
    /** Orbit radius in pixels. Default: 50 */
    radius?: number

    /** Animation duration in ms (one full rotation). Default: 4000 */
    duration?: number

    /** Direction: 'clockwise' | 'counterclockwise'. Default: 'clockwise' */
    direction?: 'clockwise' | 'counterclockwise'

    /** Easing function. Default: 'linear' */
    easing?: string

    /** Start angle in degrees. Default: 0 */
    startAngle?: number

    /** Elliptical orbit (x/y ratio). Default: 1 (circular) */
    ellipse?: number

    /** Add 3D tilt effect. Default: false */
    tilt?: boolean

    /** Tilt angle in degrees. Default: 20 */
    tiltAngle?: number

    /** Scale variation during orbit. Default: false */
    scaleVariation?: boolean
}

// ============================================================================
// CONSTANTS
// ============================================================================

const ORBIT_DEFAULTS: Partial<SparkOrbitOptions> = {
    radius: 50,
    duration: 4000,
    direction: 'clockwise',
    easing: 'linear',
    startAngle: 0,
    ellipse: 1,
    tilt: false,
    tiltAngle: 20,
    scaleVariation: false,
}

// ============================================================================
// ORBIT EFFECT
// ============================================================================

export function orbit(options?: SparkOrbitOptions): SparkEffectResult {
    const merged = mergeOptions(options, ORBIT_DEFAULTS) as Required<SparkOrbitOptions>

    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-orbit-static',
        })
    }

    const animationId = generateAnimationId('orbit')
    const keyframes = buildOrbitKeyframes(merged)

    injectAnimation(animationId, keyframes)

    const className = injectOrbitStyles(animationId, merged)

    return createSimpleEffectResult({
        className,
        style: {
            willChange: 'transform',
        },
    })
}

function buildOrbitKeyframes(options: Required<SparkOrbitOptions>): string {
    const { radius, direction, startAngle, ellipse, tilt, tiltAngle, scaleVariation } = options

    const radiusY = radius * ellipse
    const dir = direction === 'counterclockwise' ? -1 : 1

    // Generate keyframes for smooth circular/elliptical motion
    const steps = 8
    let keyframesStr = ''

    for (let i = 0; i <= steps; i++) {
        const percent = (i / steps) * 100
        const angle = (startAngle + (i / steps) * 360 * dir) * (Math.PI / 180)

        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radiusY

        let transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`

        // Add tilt for 3D effect
        if (tilt) {
            const rotateX = Math.sin(angle) * tiltAngle
            transform += ` rotateX(${rotateX.toFixed(2)}deg)`
        }

        // Add scale variation (closer = bigger)
        if (scaleVariation) {
            const scale = 1 + Math.sin(angle) * 0.1
            transform += ` scale(${scale.toFixed(3)})`
        }

        keyframesStr += `
            ${percent}% {
                transform: ${transform};
            }
        `
    }

    return keyframesStr
}

function injectOrbitStyles(animationId: string, options: Required<SparkOrbitOptions>): string {
    if (!isBrowser()) return `spark-orbit-${animationId}`

    const className = `spark-orbit-${animationId}`
    const styleId = `spark-orbit-style-${animationId}`

    if (document.getElementById(styleId)) return className

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `
.${className} {
    animation: ${animationId} ${options.duration}ms ${options.easing} infinite;
    will-change: transform;
    backface-visibility: hidden;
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

export default orbit
