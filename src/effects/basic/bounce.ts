/**
 * sparkfx - Premium micro-interactions
 * Bounce effect with customizable intensity and bounce count
 */

import type { SparkBounceOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, applyIntensity } from '../../core/engine'
import { injectBaseStyles, injectAnimation, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkBounceOptions> = {
    duration: 400,
    bounces: 1,
    trigger: 'hover',
    intensity: 1,
}

export function bounce(options?: SparkBounceOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkBounceOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const bounceHeight = applyIntensity(20, opts.intensity)
    const animationName = `sparkfx-bounce-${opts.bounces}-${Math.round(bounceHeight)}`

    // Generate keyframes based on bounces
    let keyframes = '0%, 100% { transform: translateY(0); }'
    const step = 100 / (opts.bounces * 2)

    for (let i = 0; i < opts.bounces; i++) {
        const upPercent = step * (i * 2 + 1)
        const currentHeight = bounceHeight * Math.pow(0.6, i)
        keyframes += ` ${upPercent}% { transform: translateY(-${currentHeight}px); }`
    }

    injectAnimation(animationName, keyframes)

    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-bounce'),
        style: {
            ...cssVars,
            '--sparkfx-animation-name': animationName,
        },
        onMouseEnter: opts.trigger === 'hover' ? undefined : undefined, // Handled via CSS if strictly hover
        // But for completeness and manual control:
    }
}
