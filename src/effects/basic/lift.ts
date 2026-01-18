/**
 * sparkfx - Premium micro-interactions
 * Lift effect with optional shadow and depth
 */

import type { SparkLiftOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, applyIntensity } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkLiftOptions> = {
    duration: 200,
    distance: 8,
    shadow: true,
    trigger: 'hover',
    intensity: 1,
}

export function lift(options?: SparkLiftOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkLiftOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const distance = applyIntensity(opts.distance, opts.intensity)
    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    const shadowValue = opts.shadow
        ? `0 ${distance * 2}px ${distance * 3}px rgba(0, 0, 0, 0.15)`
        : 'none'

    return {
        className: clsx('sparkfx-effect', 'sparkfx-lift'),
        style: {
            ...cssVars,
            '--sparkfx-lift-distance': `-${distance}px`,
            '--sparkfx-lift-shadow': shadowValue,
            transition: `transform var(--sparkfx-duration) var(--sparkfx-easing), box-shadow var(--sparkfx-duration) var(--sparkfx-easing)`,
        },
        onMouseEnter: (e: any) => {
            const target = e.currentTarget as HTMLElement
            if (opts.trigger === 'hover') {
                target.style.transform = `translateY(-${distance}px)`
                if (opts.shadow) target.style.boxShadow = shadowValue
            }
        },
        onMouseLeave: (e: any) => {
            const target = e.currentTarget as HTMLElement
            if (opts.trigger === 'hover') {
                target.style.transform = 'translateY(0)'
                target.style.boxShadow = 'none'
            }
        },
    }
}
