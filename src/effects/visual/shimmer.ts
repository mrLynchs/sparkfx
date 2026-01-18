/**
 * sparkfx - Premium micro-interactions
 * Subtle light sweep animation
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkBaseOptions> = {
    duration: 1500,
    trigger: 'always',
}

export function shimmer(options?: SparkBaseOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkBaseOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: 'linear',
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-shimmer'),
        style: {
            ...cssVars,
        },
    }
}
