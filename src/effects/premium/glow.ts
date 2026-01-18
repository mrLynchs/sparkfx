/**
 * sparkfx - Premium micro-interactions
 * Neon glow effect for borders and depth
 */

import type { SparkGlowOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, applyIntensity } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkGlowOptions> = {
    duration: 300,
    color: '#00ffa3',
    spread: 20,
    trigger: 'hover',
    intensity: 1,
}

export function glow(options?: SparkGlowOptions): SparkResult {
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

    const glowShadow = `
    0 0 ${spread / 2}px ${opts.color},
    0 0 ${spread}px ${opts.color},
    0 0 ${spread * 1.5}px ${opts.color}
  `

    return {
        className: clsx('sparkfx-effect', 'sparkfx-glow'),
        style: {
            ...cssVars,
            transition: `box-shadow var(--sparkfx-duration) var(--sparkfx-easing), filter var(--sparkfx-duration) var(--sparkfx-easing)`,
        },
        onMouseEnter: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.boxShadow = glowShadow
                target.style.filter = 'brightness(1.1)'
            }
        },
        onMouseLeave: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.boxShadow = 'none'
                target.style.filter = 'brightness(1)'
            }
        },
    }
}
