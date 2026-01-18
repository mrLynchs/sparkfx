/**
 * sparkfx - Premium micro-interactions
 * Wave effect - Letters moving in wave motion
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles } from '../../core/styles'
import clsx from 'clsx'

interface WaveOptions extends SparkBaseOptions {
    amplitude?: number
    speed?: number
}

const defaultOptions: Partial<WaveOptions> = {
    trigger: 'hover',
    duration: 400,
    amplitude: 8,
    speed: 100,
}

function injectWaveStyles() {
    if (document.getElementById('sparkfx-wave-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-wave-styles'
    style.textContent = `
        .sparkfx-wave {
            display: inline-block;
        }
        
        .sparkfx-wave-letter {
            display: inline-block;
            animation: sparkfx-wave-float 0.4s ease-in-out;
            animation-fill-mode: both;
        }
        
        @keyframes sparkfx-wave-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(var(--wave-amplitude, -8px)); }
        }
    `
    document.head.appendChild(style)
}

export function wave(options?: WaveOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<WaveOptions>

    injectBaseStyles()
    injectWaveStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    let isAnimating = false
    let originalHTML = ''

    const startWave = (e: Event) => {
        if (isAnimating) return
        isAnimating = true

        const target = e.currentTarget as HTMLElement

        if (!originalHTML) {
            originalHTML = target.innerHTML
        }

        const text = target.textContent || ''
        target.innerHTML = ''

        text.split('').forEach((char, i) => {
            const span = document.createElement('span')
            span.className = 'sparkfx-wave-letter'
            span.textContent = char === ' ' ? '\u00A0' : char
            span.style.setProperty('--wave-amplitude', `-${opts.amplitude}px`)
            span.style.animationDelay = `${i * opts.speed}ms`
            target.appendChild(span)
        })

        const totalDuration = text.length * opts.speed + opts.duration
        setTimeout(() => {
            target.innerHTML = originalHTML
            isAnimating = false
        }, totalDuration)
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-wave'),
        onMouseEnter: opts.trigger === 'hover' ? startWave : undefined,
        onClick: opts.trigger === 'click' ? startWave : undefined,
    }
}
