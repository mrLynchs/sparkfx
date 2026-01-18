/**
 * sparkfx - Premium micro-interactions
 * Neon glow effect for borders and depth
 */

import type { SparkGlowOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, applyIntensity, sanitizeColor, validateNumber } from '../../core/engine'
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

    // Sanitize inputs for security
    const safeColor = sanitizeColor(opts.color, '#00ffa3')
    const safeSpread = validateNumber(opts.spread, 1, 100, 20)

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const spread = applyIntensity(safeSpread, opts.intensity)
    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    const glowShadow = `
    0 0 ${spread / 2}px ${safeColor},
    0 0 ${spread}px ${safeColor},
    0 0 ${spread * 1.5}px ${safeColor}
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
