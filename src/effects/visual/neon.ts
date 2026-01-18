/**
 * sparkfx - Premium micro-interactions
 * Neon glow effect for vibrant UI
 */

import type { SparkGlowOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, applyIntensity } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkGlowOptions> = {
    duration: 300,
    color: '#00d4ff',
    spread: 20,
    trigger: 'hover',
    intensity: 1,
}

export function neon(options?: SparkGlowOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkGlowOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const spread = applyIntensity(opts.spread, opts.intensity)
    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-neon'),
        style: {
            ...cssVars,
            '--sparkfx-neon-color': opts.color,
            '--sparkfx-neon-spread': `${spread}px`,
        },
    }
}
