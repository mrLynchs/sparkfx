/**
 * sparkfx - Premium micro-interactions
 * Gradient effect - Animated color gradient cycling
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

interface GradientOptions extends SparkBaseOptions {
    colors?: string[]
    speed?: number
    angle?: number
}

const defaultOptions: Partial<GradientOptions> = {
    trigger: 'always',
    duration: 3000,
    colors: ['#ff0080', '#7928ca', '#0070f3', '#00d4ff'],
    speed: 3,
    angle: 45,
}

function injectGradientStyles() {
    if (document.getElementById('sparkfx-gradient-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-gradient-styles'
    style.textContent = `
        .sparkfx-gradient {
            background-size: 300% 300%;
            animation: sparkfx-gradient-shift var(--gradient-speed, 3s) ease infinite;
        }
        
        @keyframes sparkfx-gradient-shift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
    `
    document.head.appendChild(style)
}

export function gradient(options?: GradientOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<GradientOptions>

    injectBaseStyles()
    injectGradientStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const gradientValue = `linear-gradient(${opts.angle}deg, ${opts.colors.join(', ')})`

    return {
        className: clsx('sparkfx-effect', 'sparkfx-gradient'),
        style: {
            ...generateCSSVars(opts),
            background: gradientValue,
            '--gradient-speed': `${opts.speed}s`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
        } as Record<string, string | number>,
    }
}
