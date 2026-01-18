/**
 * sparkfx - Premium micro-interactions
 * Firework effect - Expressive celebration explosions
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

interface FireworkOptions extends SparkBaseOptions {
    colors?: string[]
    particleCount?: number
    spread?: number
}

const defaultOptions: Partial<FireworkOptions> = {
    trigger: 'click',
    duration: 800,
    colors: ['#ff0000', '#ffd700', '#00ff00', '#00bfff', '#ff00ff', '#ff6600'],
    particleCount: 24,
    spread: 80,
}

function createParticle(container: HTMLElement, x: number, y: number, color: string, angle: number, distance: number) {
    const particle = document.createElement('span')
    particle.className = 'sparkfx-firework-particle'

    const size = Math.random() * 6 + 3
    const endX = Math.cos(angle * Math.PI / 180) * distance
    const endY = Math.sin(angle * Math.PI / 180) * distance

    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        pointer-events: none;
        left: ${x}px;
        top: ${y}px;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 ${size * 2}px ${color};
        animation: sparkfx-firework-explode 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        --fw-x: ${endX}px;
        --fw-y: ${endY}px;
    `

    container.appendChild(particle)
    setTimeout(() => particle.remove(), 800)
}

function injectFireworkStyles() {
    if (document.getElementById('sparkfx-firework-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-firework-styles'
    style.textContent = `
        @keyframes sparkfx-firework-explode {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(0);
            }
            30% {
                opacity: 1;
                transform: translate(calc(-50% + var(--fw-x) * 0.8), calc(-50% + var(--fw-y) * 0.8)) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translate(calc(-50% + var(--fw-x)), calc(-50% + var(--fw-y) + 20px)) scale(0.3);
            }
        }
        
        .sparkfx-firework {
            position: relative;
            overflow: visible !important;
        }
    `
    document.head.appendChild(style)
}

export function firework(options?: FireworkOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<FireworkOptions>

    injectBaseStyles()
    injectFireworkStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    const triggerFirework = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement
        const rect = target.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const angleStep = 360 / opts.particleCount

        for (let i = 0; i < opts.particleCount; i++) {
            const angle = angleStep * i + (Math.random() * 20 - 10)
            const distance = opts.spread * (0.6 + Math.random() * 0.4)
            const color = opts.colors[Math.floor(Math.random() * opts.colors.length)]

            setTimeout(() => {
                createParticle(target, x, y, color, angle, distance)
            }, Math.random() * 100)
        }
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-firework'),
        style: generateCSSVars(opts),
        onClick: opts.trigger === 'click' ? triggerFirework : undefined,
        onMouseEnter: opts.trigger === 'hover' ? triggerFirework : undefined,
    }
}
