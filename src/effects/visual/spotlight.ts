import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

export function spotlight(options?: SparkBaseOptions): SparkResult {
    const opts = mergeOptions(options, { trigger: 'hover' }) as Required<SparkBaseOptions>
    injectBaseStyles()
    if (!shouldAnimate(opts)) return { className: 'sparkfx-effect' }
    return {
        className: clsx('sparkfx-effect', 'sparkfx-spotlight'),
        onMouseMove: (e: any) => {
            const target = e.currentTarget as HTMLElement
            const rect = target.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            target.style.setProperty('--sparkfx-spotlight-x', `${x}px`)
            target.style.setProperty('--sparkfx-spotlight-y', `${y}px`)
        }
    }
}
