/**
 * sparkfx - Premium micro-interactions
 * Elastic effect - Bouncy spring physics animation
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

interface ElasticOptions extends SparkBaseOptions {
    scale?: number
    bounces?: number
}

const defaultOptions: Partial<ElasticOptions> = {
    trigger: 'hover',
    duration: 600,
    scale: 1.15,
    bounces: 3,
}

function injectElasticStyles() {
    if (document.getElementById('sparkfx-elastic-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-elastic-styles'
    style.textContent = `
        .sparkfx-elastic {
            transition: transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        .sparkfx-elastic-active {
            animation: sparkfx-elastic-bounce 0.6s ease-out;
        }
        
        @keyframes sparkfx-elastic-bounce {
            0% { transform: scale(1); }
            20% { transform: scale(var(--elastic-scale, 1.15)); }
            40% { transform: scale(0.95); }
            60% { transform: scale(1.05); }
            80% { transform: scale(0.98); }
            100% { transform: scale(1); }
        }
    `
    document.head.appendChild(style)
}

export function elastic(options?: ElasticOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<ElasticOptions>

    injectBaseStyles()
    injectElasticStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const trigger = (e: Event) => {
        const target = e.currentTarget as HTMLElement
        target.style.setProperty('--elastic-scale', String(opts.scale))
        target.classList.remove('sparkfx-elastic-active')
        void target.offsetWidth // Force reflow
        target.classList.add('sparkfx-elastic-active')
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-elastic'),
        style: generateCSSVars(opts),
        onMouseEnter: opts.trigger === 'hover' ? trigger : undefined,
        onClick: opts.trigger === 'click' ? trigger : undefined,
    }
}
