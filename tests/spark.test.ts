/**
 * sparkfx - Premium micro-interactions for core functionality
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock DOM
beforeEach(() => {
    document.head.innerHTML = ''
    document.body.innerHTML = ''
})

describe('spark effects', () => {
    it('should export spark object with all effects', async () => {
        const { spark } = await import('../src/index')

        // Basic effects
        expect(spark.bounce).toBeDefined()
        expect(spark.pulse).toBeDefined()
        expect(spark.lift).toBeDefined()
        expect(spark.scale).toBeDefined()
        expect(spark.shake).toBeDefined()
        expect(spark.fade).toBeDefined()
        expect(spark.slide).toBeDefined()
        expect(spark.rotate).toBeDefined()

        // Premium effects
        expect(spark.glow).toBeDefined()
        expect(spark.ripple).toBeDefined()
        expect(spark.magnetic).toBeDefined()
        expect(spark.tilt).toBeDefined()
        expect(spark.elastic).toBeDefined()
        expect(spark.jelly).toBeDefined()
        expect(spark.rubber).toBeDefined()
        expect(spark.morph).toBeDefined()

        // Visual effects
        expect(spark.glitch).toBeDefined()
        expect(spark.blur).toBeDefined()
        expect(spark.neon).toBeDefined()
        expect(spark.glass).toBeDefined()
        expect(spark.shimmer).toBeDefined()
        expect(spark.gradient).toBeDefined()
        expect(spark.spotlight).toBeDefined()
        expect(spark.hologram).toBeDefined()

        // Celebration effects
        expect(spark.confetti).toBeDefined()
        expect(spark.sparkle).toBeDefined()
        expect(spark.firework).toBeDefined()
        expect(spark.celebrate).toBeDefined()

        // Text effects
        expect(spark.typewriter).toBeDefined()
        expect(spark.scramble).toBeDefined()
        expect(spark.wave).toBeDefined()
        expect(spark.highlight).toBeDefined()
    })

    it('bounce effect should return SparkResult', async () => {
        const { bounce } = await import('../src/effects/basic/bounce')

        const result = bounce()

        expect(result).toHaveProperty('className')
        expect(result.className).toContain('spark-effect')
    })

    it('should accept custom options', async () => {
        const { lift } = await import('../src/effects/basic/lift')

        const result = lift({ duration: 500, distance: 20 })

        expect(result).toBeDefined()
        expect(result.style).toBeDefined()
    })

    it('should respect reduced motion preference', async () => {
        // Mock matchMedia for reduced motion
        Object.defineProperty(window, 'matchMedia', {
            value: vi.fn().mockReturnValue({
                matches: true,
                addListener: vi.fn(),
                removeListener: vi.fn(),
            }),
        })

        const { bounce } = await import('../src/effects/basic/bounce')

        const result = bounce({ reduceMotion: true })

        expect(result.className).toContain('spark-reduced-motion')
    })
})

describe('CSS injection', () => {
    it('should inject base styles', async () => {
        const { injectBaseStyles } = await import('../src/core/styles')

        injectBaseStyles()

        const styleEl = document.getElementById('sparkfx-styles')
        expect(styleEl).toBeDefined()
        expect(styleEl?.textContent).toContain('.spark-effect')
    })

    it('should only inject styles once', async () => {
        const { injectBaseStyles } = await import('../src/core/styles')

        injectBaseStyles()
        injectBaseStyles()

        const styles = document.querySelectorAll('#sparkfx-styles')
        expect(styles.length).toBe(1)
    })
})

describe('engine utilities', () => {
    it('should merge options correctly', async () => {
        const { mergeOptions } = await import('../src/core/engine')

        const result = mergeOptions({ duration: 500 })

        expect(result.duration).toBe(500)
        expect(result.intensity).toBe(1)
        expect(result.trigger).toBe('hover')
    })

    it('should clamp values', async () => {
        const { clamp } = await import('../src/core/engine')

        expect(clamp(5, 0, 10)).toBe(5)
        expect(clamp(-5, 0, 10)).toBe(0)
        expect(clamp(15, 0, 10)).toBe(10)
    })

    it('should generate unique IDs', async () => {
        const { generateId } = await import('../src/core/engine')

        const id1 = generateId()
        const id2 = generateId()

        expect(id1).not.toBe(id2)
        expect(id1).toContain('spark-')
    })
})
