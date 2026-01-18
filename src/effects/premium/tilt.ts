/**
 * sparkfx - Premium micro-interactions
 * 3D Tilt effect with optional glare
 */

import type { SparkTiltOptions, SparkResult } from '../../core/types'
import { mergeOptions, injectBaseStyles } from '../../core/engine'
import clsx from 'clsx'

const defaultOptions: Partial<SparkTiltOptions> = {
    angle: 15,
    glare: true,
    perspective: 1000,
    trigger: 'move',
}

export function tilt(options?: SparkTiltOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkTiltOptions>

    injectBaseStyles()

    return {
        className: clsx('sparkfx-effect', 'sparkfx-tilt'),
        onMouseMove: (e: any) => {
            if (opts.trigger === 'move') {
                const target = e.currentTarget as HTMLElement
                const rect = target.getBoundingClientRect()
                const x = e.clientX - rect.left
                const y = e.clientY - rect.top

                const centerX = rect.width / 2
                const centerY = rect.height / 2

                const rotateY = ((x - centerX) / centerX) * opts.angle
                const rotateX = ((centerY - y) / centerY) * opts.angle

                target.style.transform = `perspective(${opts.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
            }
        },
        onMouseLeave: (e: any) => {
            const target = e.currentTarget as HTMLElement
            target.style.transform = `perspective(${opts.perspective}px) rotateX(0deg) rotateY(0deg)`
        },
    }
}
