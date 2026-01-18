/**
 * sparkfx - Premium micro-interactions
 * Fade effect for smooth transitions
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

export interface SparkFadeOptions extends SparkBaseOptions {
    /** Target opacity (default: 0.6) */
    opacity?: number
}

const defaultOptions: Partial<SparkFadeOptions> = {
    duration: 200,
    opacity: 0.6,
    trigger: 'hover',
    intensity: 1,
}

export function fade(options?: SparkFadeOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkFadeOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const targetOpacity = opts.opacity
    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-fade'),
        style: {
            ...cssVars,
            transition: `opacity var(--sparkfx-duration) var(--sparkfx-easing)`,
        },
        onMouseEnter: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.opacity = String(targetOpacity)
            }
        },
        onMouseLeave: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.opacity = '1'
            }
        },
    }
}
