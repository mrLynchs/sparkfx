/**
 * sparkfx - Premium micro-interactions
 * Glassmorphism effect with backdrop blur
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkBaseOptions> = {
    duration: 300,
    trigger: 'always',
}

export function glass(options?: SparkBaseOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkBaseOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-glass'),
        style: {
            ...cssVars,
        },
    }
}
