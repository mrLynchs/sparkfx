/**
 * sparkfx - Premium micro-interactions
 * Pulse effect for loading states or highlighting
 */

import type { SparkPulseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, injectAnimation, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkPulseOptions> = {
    duration: 1000,
    count: -1, // infinite
    scale: 1.05,
    trigger: 'always',
    intensity: 1,
}

export function pulse(options?: SparkPulseOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkPulseOptions>

    injectBaseStyles()

    const scaleValue = 1 + (opts.scale - 1) * opts.intensity
    const animationName = `sparkfx-pulse-${scaleValue.toString().replace('.', '_')}`

    injectAnimation(animationName, `
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(${scaleValue}); opacity: 0.8; }
  `)

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    const iterationCount = opts.count === -1 ? 'infinite' : opts.count

    return {
        className: clsx('sparkfx-effect', 'sparkfx-pulse'),
        style: {
            ...cssVars,
            animation: `${animationName} ${opts.duration}ms ${opts.easing} ${iterationCount}`,
        },
    }
}
