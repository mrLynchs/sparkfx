/**
 * sparkfx - Premium micro-interactions
 * Slide effect in four directions
 */

import type { SparkSlideOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, applyIntensity } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkSlideOptions> = {
    duration: 200,
    direction: 'up',
    distance: 10,
    trigger: 'hover',
    intensity: 1,
}

export function slide(options?: SparkSlideOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkSlideOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const distance = applyIntensity(opts.distance, opts.intensity)
    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    const getTransform = () => {
        switch (opts.direction) {
            case 'up': return `translateY(-${distance}px)`
            case 'down': return `translateY(${distance}px)`
            case 'left': return `translateX(-${distance}px)`
            case 'right': return `translateX(${distance}px)`
            default: return `translateY(-${distance}px)`
        }
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-slide'),
        style: {
            ...cssVars,
            transition: `transform var(--sparkfx-duration) var(--sparkfx-easing)`,
        },
        onMouseEnter: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.transform = getTransform()
            }
        },
        onMouseLeave: (e: any) => {
            if (opts.trigger === 'hover') {
                const target = e.currentTarget as HTMLElement
                target.style.transform = 'translate(0)'
            }
        },
    }
}
