/**
 * sparkfx - Premium micro-interactions
 * Jelly effect - Soft wobble animation
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

interface JellyOptions extends SparkBaseOptions {
    intensity?: number
}

const defaultOptions: Partial<JellyOptions> = {
    trigger: 'hover',
    duration: 500,
    intensity: 1,
}

function injectJellyStyles() {
    if (document.getElementById('sparkfx-jelly-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-jelly-styles'
    style.textContent = `
        .sparkfx-jelly {
            transition: transform 0.1s ease-out;
        }
        
        .sparkfx-jelly-active {
            animation: sparkfx-jelly-wobble 0.5s ease-out;
        }
        
        @keyframes sparkfx-jelly-wobble {
            0% { transform: scale(1, 1); }
            15% { transform: scale(1.1, 0.9); }
            30% { transform: scale(0.9, 1.1); }
            45% { transform: scale(1.05, 0.95); }
            60% { transform: scale(0.97, 1.03); }
            75% { transform: scale(1.02, 0.98); }
            100% { transform: scale(1, 1); }
        }
    `
    document.head.appendChild(style)
}

export function jelly(options?: JellyOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<JellyOptions>

    injectBaseStyles()
    injectJellyStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const trigger = (e: Event) => {
        const target = e.currentTarget as HTMLElement
        target.classList.remove('sparkfx-jelly-active')
        void target.offsetWidth
        target.classList.add('sparkfx-jelly-active')
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-jelly'),
        style: generateCSSVars(opts),
        onMouseEnter: opts.trigger === 'hover' ? trigger : undefined,
        onClick: opts.trigger === 'click' ? trigger : undefined,
    }
}
