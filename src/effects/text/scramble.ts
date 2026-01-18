/**
 * sparkfx - Premium micro-interactions
 * Hacker-style text scramble decryption
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkBaseOptions> = {
    duration: 1000,
    trigger: 'hover',
}

const CHARS = 'ABCDEFGHIKLMNOPQRSTUVWXYZ0123456789@#$%&'

export function scramble(options?: SparkBaseOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkBaseOptions>

    injectBaseStyles()

    let interval: any = null

    const startScramble = (target: HTMLElement) => {
        const originalText = target.innerText
        let iteration = 0

        clearInterval(interval)

        interval = setInterval(() => {
            target.innerText = originalText
                .split('')
                .map((char, index) => {
                    if (index < iteration) return originalText[index]
                    return CHARS[Math.floor(Math.random() * CHARS.length)]
                })
                .join('')

            if (iteration >= originalText.length) {
                clearInterval(interval)
            }

            iteration += 1 / 3
        }, opts.duration / (originalText.length * 3))
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-scramble'),
        onMouseEnter: (e: any) => {
            if (opts.trigger === 'hover') {
                startScramble(e.currentTarget as HTMLElement)
            }
        },
    }
}
