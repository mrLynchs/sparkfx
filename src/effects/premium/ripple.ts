/**
 * Ripple Effect - Material Design ripple efekti
 */

import type { SparkRippleOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'

const defaultOptions: Partial<SparkRippleOptions> = {
    duration: 600,
    color: 'rgba(255, 255, 255, 0.3)',
    trigger: 'click',
}

export function ripple(options?: SparkRippleOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions)

    injectBaseStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'spark-effect spark-reduced-motion' }
    }

    const cssVars = generateCSSVars({
        duration: opts.duration,
    })

    const createRipple = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement
        const rect = target.getBoundingClientRect()
        const size = Math.max(rect.width, rect.height) * 2

        const rippleEl = document.createElement('span')
        rippleEl.className = 'spark-ripple'
        rippleEl.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      background: ${opts.color};
    `

        // Ensure positioned container
        if (getComputedStyle(target).position === 'static') {
            target.style.position = 'relative'
        }
        target.style.overflow = 'hidden'

        target.appendChild(rippleEl)

        setTimeout(() => {
            rippleEl.remove()
        }, opts.duration)
    }

    return {
        className: 'spark-effect spark-ripple-container',
        style: cssVars,
        onClick: createRipple,
    }
}
