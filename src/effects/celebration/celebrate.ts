/**
 * sparkfx - Premium micro-interactions
 * Combined celebration effects
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import { confetti } from './confetti'
import { sparkle } from './sparkle'
import clsx from 'clsx'

const defaultOptions: Partial<SparkBaseOptions> = {
    duration: 3000,
    trigger: 'click',
}

export function celebrate(options?: SparkBaseOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkBaseOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const cssVars = generateCSSVars({
        duration: opts.duration,
    })

    const confettiResult = confetti({ ...opts, trigger: 'click' })
    const sparkleResult = sparkle({ ...opts, trigger: 'hover' })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-celebrate'),
        style: cssVars,
        onClick: (e: any) => {
            confettiResult.onClick?.(e)
        },
        onMouseEnter: (e: any) => {
            sparkleResult.onMouseEnter?.(e)
        },
        onMouseLeave: (e: any) => {
            sparkleResult.onMouseLeave?.(e)
        },
    }
}
