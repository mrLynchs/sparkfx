/**
 * sparkfx - Premium micro-interactions
 * Highlight effect - Marker pen style text highlighting
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

interface HighlightOptions extends SparkBaseOptions {
    color?: string
    height?: string
}

const defaultOptions: Partial<HighlightOptions> = {
    trigger: 'hover',
    duration: 300,
    color: 'rgba(0, 255, 163, 0.3)',
    height: '40%',
}

function injectHighlightStyles() {
    if (document.getElementById('sparkfx-highlight-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-highlight-styles'
    style.textContent = `
        .sparkfx-highlight {
            position: relative;
            display: inline-block;
        }
        
        .sparkfx-highlight::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0%;
            height: var(--highlight-height, 40%);
            background: var(--highlight-color, rgba(0, 255, 163, 0.3));
            z-index: -1;
            transition: width var(--sparkfx-duration) var(--sparkfx-easing);
        }
        
        .sparkfx-highlight-active::after {
            width: 100%;
        }
    `
    document.head.appendChild(style)
}

export function highlight(options?: HighlightOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<HighlightOptions>

    injectBaseStyles()
    injectHighlightStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const activate = (e: Event) => {
        const target = e.currentTarget as HTMLElement
        target.classList.add('sparkfx-highlight-active')
    }

    const deactivate = (e: Event) => {
        const target = e.currentTarget as HTMLElement
        target.classList.remove('sparkfx-highlight-active')
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-highlight'),
        style: {
            ...generateCSSVars(opts),
            '--highlight-color': opts.color,
            '--highlight-height': opts.height,
        } as Record<string, string | number>,
        onMouseEnter: opts.trigger === 'hover' ? activate : undefined,
        onMouseLeave: opts.trigger === 'hover' ? deactivate : undefined,
    }
}
