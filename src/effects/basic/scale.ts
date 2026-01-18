/**
 * sparkfx - Premium micro-interactions
 * Scale effect for hovering and clicking
 */

import type { SparkScaleOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkScaleOptions> = {
    duration: 200,
    scale: 1.1,
    trigger: 'hover',
    intensity: 1,
}

export function scale(options?: SparkScaleOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkScaleOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const scaleValue = 1 + (opts.scale - 1) * opts.intensity
    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-scale'),
        style: {
            ...cssVars,
            transition: `transform var(--sparkfx-duration) var(--sparkfx-easing)`,
        },
        onMouseEnter: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.transform = `scale(${scaleValue})`
            }
        },
        onMouseLeave: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.transform = 'scale(1)'
            }
        },
    }
}
