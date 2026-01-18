/**
 * sparkfx - Premium micro-interactions
 * Magnetic effect for cursor-following elements
 */

import type { SparkMagneticOptions, SparkResult } from '../../core/types'
import { mergeOptions, injectBaseStyles } from '../../core/engine'
import clsx from 'clsx'

const defaultOptions: Partial<SparkMagneticOptions> = {
    strength: 0.5,
    distance: 100,
    trigger: 'move',
}

export function magnetic(options?: SparkMagneticOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkMagneticOptions>

    injectBaseStyles()

    return {
        className: clsx('sparkfx-effect', 'sparkfx-magnetic'),
        onMouseMove: (e: any) => {
            if (opts.trigger === 'move') {
                const target = e.currentTarget as HTMLElement
                const rect = target.getBoundingClientRect()
                const centerX = rect.left + rect.width / 2
                const centerY = rect.top + rect.height / 2

                const relX = e.clientX - centerX
                const relY = e.clientY - centerY
                const dist = Math.sqrt(relX * relX + relY * relY)

                if (dist < opts.distance) {
                    const moveX = relX * opts.strength
                    const moveY = relY * opts.strength
                    target.style.transform = `translate(${moveX}px, ${moveY}px)`
                } else {
                    target.style.transform = 'translate(0, 0)'
                }
            }
        },
        onMouseLeave: (e: any) => {
            const target = e.currentTarget as HTMLElement
            target.style.transform = 'translate(0, 0)'
        },
    }
}
