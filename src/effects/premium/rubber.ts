import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

export function rubber(options?: SparkBaseOptions): SparkResult {
    const opts = mergeOptions(options, { trigger: 'click' }) as Required<SparkBaseOptions>
    injectBaseStyles()
    if (!shouldAnimate(opts)) return { className: 'sparkfx-effect' }
    return {
        className: clsx('sparkfx-effect', 'sparkfx-rubber'),
        style: generateCSSVars(opts)
    }
}
