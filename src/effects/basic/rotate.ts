/**
 * sparkfx - Premium micro-interactions
 * Rotate effect for playful UI elements
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, applyIntensity } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

export interface SparkRotateOptions extends SparkBaseOptions {
    /** Rotation angle in degrees (default: 5) */
    angle?: number
    /** Rotation direction (default: 'clockwise') */
    direction?: 'clockwise' | 'counterclockwise'
}

const defaultOptions: Partial<SparkRotateOptions> = {
    duration: 200,
    angle: 5,
    direction: 'clockwise',
    trigger: 'hover',
    intensity: 1,
}

export function rotate(options?: SparkRotateOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkRotateOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const angle = applyIntensity(opts.angle, opts.intensity)
    const directionMultiplier = opts.direction === 'counterclockwise' ? -1 : 1
    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-rotate'),
        style: {
            ...cssVars,
            transition: `transform var(--sparkfx-duration) var(--sparkfx-easing)`,
        },
        onMouseEnter: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.transform = `rotate(${angle * directionMultiplier}deg)`
            }
        },
        onMouseLeave: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.transform = 'rotate(0)'
            }
        },
    }
}
