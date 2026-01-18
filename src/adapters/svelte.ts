/**
 * sparkfx - Svelte Adapter
 * Actions for Svelte integration
 */

import { spark } from '../index'
import type { SparkEffectName, SparkBaseOptions, SparkResult } from '../core/types'

/**
 * Svelte action to apply a spark effect
 */
export function sparkAction(node: HTMLElement, params: { name: SparkEffectName; options?: SparkBaseOptions }) {
    let result: SparkResult | null = null

    const setup = (p: typeof params) => {
        const effectFn = (spark as any)[p.name]
        if (typeof effectFn !== 'function') return

        result = effectFn(p.options)
        if (!result) return

        if (result.className) node.classList.add(...result.className.split(' '))
        if (result.style) {
            Object.entries(result.style).forEach(([k, v]) => node.style.setProperty(k, String(v)))
        }

        if (result.onMouseEnter) node.addEventListener('mouseenter', result.onMouseEnter)
        if (result.onMouseLeave) node.addEventListener('mouseleave', result.onMouseLeave)
        if (result.onClick) node.addEventListener('click', result.onClick)
    }

    setup(params)

    return {
        update(newParams: typeof params) {
            // Cleanup usually needed here before re-setup
            setup(newParams)
        },
        destroy() {
            if (result?.destroy) result.destroy()
        }
    }
}
