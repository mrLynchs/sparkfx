/**
 * sparkfx - Premium micro-interactions
 * Cyberpunk glitch effect with offset colors
 */

import type { SparkGlitchOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkGlitchOptions> = {
    duration: 300,
    color1: '#ff0055',
    color2: '#00d4ff',
    trigger: 'hover',
    intensity: 1,
}

export function glitch(options?: SparkGlitchOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkGlitchOptions>

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const cssVars = generateCSSVars({
        duration: opts.duration,
        easing: opts.easing,
    })

    return {
        className: clsx('sparkfx-effect', 'sparkfx-glitch'),
        style: {
            ...cssVars,
            '--sparkfx-glitch-color1': opts.color1,
            '--sparkfx-glitch-color2': opts.color2,
            position: 'relative',
        },
    }
}
