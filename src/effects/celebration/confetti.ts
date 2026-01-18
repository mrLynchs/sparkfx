/**
 * sparkfx - Premium micro-interactions
 * Confetti celebration effect
 */

import type { SparkConfettiOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate, random, randomItem, generateId } from '../../core/engine'
import { injectBaseStyles, injectAnimation } from '../../core/styles'
import clsx from 'clsx'

const defaultOptions: Partial<SparkConfettiOptions> = {
    duration: 2000,
    count: 30,
    colors: ['#ff0055', '#00d4ff', '#00ffa3', '#ffcc00', '#ff00ff'],
    spread: 60,
    trigger: 'click',
    intensity: 1,
}

export function confetti(options?: SparkConfettiOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<SparkConfettiOptions>

    injectBaseStyles()

    const createParticles = (container: HTMLElement) => {
        const count = Math.floor(opts.count * opts.intensity)

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div')
            const size = random(5, 10)
            const color = randomItem(opts.colors)
            const id = generateId()

            particle.className = `sparkfx-confetti-particle ${id}`
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                top: 50%;
                left: 50%;
                border-radius: ${random(0, 50)}%;
                pointer-events: none;
                z-index: 1000;
            `

            const angle = random(-opts.spread, opts.spread) - 90
            const velocity = random(10, 20)
            const animationName = `sparkfx-confetti-${id}`

            injectAnimation(animationName, `
                0% { transform: translate(-50%, -50%) rotate(0deg); opacity: 1; }
                100% { transform: translate(calc(-50% + ${Math.cos(angle * Math.PI / 180) * velocity * 10}px), calc(-50% + ${Math.sin(angle * Math.PI / 180) * velocity * 10}px)) rotate(${random(0, 360)}deg); opacity: 0; }
            `)

            particle.style.animation = `${animationName} ${opts.duration}ms ease-out forwards`
            container.appendChild(particle)

            setTimeout(() => particle.remove(), opts.duration)
        }
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-confetti'),
        onClick: (e: any) => {
            if (opts.trigger === 'click') {
                createParticles(e.currentTarget as HTMLElement)
            }
        },
    }
}
