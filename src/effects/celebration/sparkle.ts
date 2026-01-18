/**
 * sparkfx - Premium micro-interactions
 * Sparkle effect - Magic stars appearing on surface
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

interface SparkleOptions extends SparkBaseOptions {
    color?: string
    count?: number
    spread?: number
}

const defaultOptions: Partial<SparkleOptions> = {
    trigger: 'hover',
    duration: 600,
    color: '#ffd700',
    count: 8,
    spread: 40,
}

function createSparkle(container: HTMLElement, color: string, spread: number) {
    const sparkle = document.createElement('span')
    sparkle.className = 'sparkfx-sparkle-particle'

    const size = Math.random() * 8 + 4
    const angle = Math.random() * 360
    const distance = Math.random() * spread + 10
    const x = Math.cos(angle * Math.PI / 180) * distance
    const y = Math.sin(angle * Math.PI / 180) * distance

    sparkle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        pointer-events: none;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 ${size}px ${color}, 0 0 ${size * 2}px ${color};
        animation: sparkfx-sparkle-fly 0.6s ease-out forwards;
        --sparkle-x: ${x}px;
        --sparkle-y: ${y}px;
    `

    container.appendChild(sparkle)
    setTimeout(() => sparkle.remove(), 600)
}

function injectSparkleStyles() {
    if (document.getElementById('sparkfx-sparkle-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-sparkle-styles'
    style.textContent = `
        @keyframes sparkfx-sparkle-fly {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(0);
            }
            50% {
                opacity: 1;
                transform: translate(calc(-50% + var(--sparkle-x)), calc(-50% + var(--sparkle-y))) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(calc(-50% + var(--sparkle-x) * 1.5), calc(-50% + var(--sparkle-y) * 1.5)) scale(0.5);
            }
        }
        
        .sparkfx-sparkle {
            position: relative;
            overflow: visible !important;
        }
    `
    document.head.appendChild(style)
}

export function sparkle(options?: SparkleOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkleOptions>

    injectBaseStyles()
    injectSparkleStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const triggerSparkles = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement
        for (let i = 0; i < opts.count; i++) {
            setTimeout(() => createSparkle(target, opts.color, opts.spread), i * 50)
        }
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-sparkle'),
        style: generateCSSVars(opts),
        onMouseEnter: opts.trigger === 'hover' ? triggerSparkles : undefined,
        onClick: opts.trigger === 'click' ? triggerSparkles : undefined,
    }
}
