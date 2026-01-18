/**
 * sparkfx - Premium micro-interactions
 * Blur effect - Dynamic focus/blur transition
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

interface BlurOptions extends SparkBaseOptions {
    amount?: number
    scale?: number
}

const defaultOptions: Partial<BlurOptions> = {
    trigger: 'hover',
    duration: 300,
    amount: 8,
    scale: 1.02,
}

export function blur(options?: BlurOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<BlurOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const baseStyle = {
        ...generateCSSVars(opts),
        transition: `filter var(--sparkfx-duration) var(--sparkfx-easing), transform var(--sparkfx-duration) var(--sparkfx-easing)`,
        filter: `blur(${opts.amount}px)`,
        transform: 'scale(0.98)',
    }

    const activate = (e: Event) => {
        const target = e.currentTarget as HTMLElement
        target.style.filter = 'blur(0)'
        target.style.transform = `scale(${opts.scale})`
    }

    const deactivate = (e: Event) => {
        const target = e.currentTarget as HTMLElement
        target.style.filter = `blur(${opts.amount}px)`
        target.style.transform = 'scale(0.98)'
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-blur'),
        style: baseStyle,
        onMouseEnter: opts.trigger === 'hover' ? activate : undefined,
        onMouseLeave: opts.trigger === 'hover' ? deactivate : undefined,
    }
}
