/**
 * sparkfx - Premium micro-interactions
 * Shake effect for alerts and interactions
 */

import type { SparkShakeOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, applyIntensity } from '../../core/engine'
import { injectBaseStyles, injectAnimation, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkShakeOptions> = {
    duration: 500,
    distance: 5,
    count: 3,
    trigger: 'click',
    intensity: 1,
}

export function shake(options?: SparkShakeOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkShakeOptions>

    injectBaseStyles()

    const distance = applyIntensity(opts.distance, opts.intensity)
    const animationName = `sparkfx-shake-${distance}`

    injectAnimation(animationName, `
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-${distance}px); }
    20%, 40%, 60%, 80% { transform: translateX(${distance}px); }
  `)

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-shake'),
        style: cssVars,
        onClick: (e: any) => {
            if (opts.trigger === 'click') {
                const target = e.currentTarget as HTMLElement
                target.style.animation = `${animationName} ${opts.duration}ms ${opts.easing}`
                setTimeout(() => {
                    target.style.animation = ''
                }, opts.duration)
            }
        },
    }
}
