/**
 * Matrix Effect
 * Digital rain effect like The Matrix movie
 * 
 * @module effects/visual/matrix
 * @version 1.2.0
 */

import { SparkBaseOptions, SparkEffectResult } from '../../core/types'
import { mergeOptions, shouldAnimate, createSimpleEffectResult } from '../../core/engine'
import { shouldReduceMotion } from '../../core/a11y'
import { isBrowser, generateAnimationId, random, randomInt } from '../../core/utils'

// ============================================================================
// TYPES
// ============================================================================

export interface SparkMatrixOptions extends SparkBaseOptions {
    /** Rain color. Default: '#00ff00' */
    color?: string

    /** Number of columns. Default: 'auto' (based on container width) */
    columns?: number | 'auto'

    /** Animation speed (1-10). Default: 5 */
    speed?: number

    /** Character set to use. Default: 'katakana' */
    charset?: 'katakana' | 'binary' | 'hex' | 'custom'

    /** Custom characters (when charset is 'custom'). Default: undefined */
    customChars?: string

    /** Opacity of falling characters. Default: 0.8 */
    opacity?: number

    /** Font size in pixels. Default: 14 */
    fontSize?: number

    /** Glow effect. Default: true */
    glow?: boolean

    /** Auto-start animation. Default: true */
    autoStart?: boolean
}

// ============================================================================
// CONSTANTS
// ============================================================================

const MATRIX_DEFAULTS: Partial<SparkMatrixOptions> = {
    color: '#00ff00',
    columns: 'auto',
    speed: 5,
    charset: 'katakana',
    opacity: 0.8,
    fontSize: 14,
    glow: true,
    autoStart: true,
}

const CHARSETS = {
    katakana: 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン',
    binary: '01',
    hex: '0123456789ABCDEF',
}

// ============================================================================
// MATRIX EFFECT
// ============================================================================

export function matrix(options?: SparkMatrixOptions): SparkEffectResult {
    const merged = mergeOptions(options, MATRIX_DEFAULTS) as Required<SparkMatrixOptions>

    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-matrix-static',
        })
    }

    const animationId = generateAnimationId('matrix')
    const className = `spark-matrix-${animationId}`

    // Inject base styles
    injectMatrixStyles(className, merged)

    // Create and manage canvas
    let canvas: HTMLCanvasElement | null = null
    let ctx: CanvasRenderingContext2D | null = null
    let animationFrame: number | null = null
    let columns: number[] = []
    let initialized = false

    const getCharset = (): string => {
        if (merged.charset === 'custom' && merged.customChars) {
            return merged.customChars
        }
        return CHARSETS[merged.charset as keyof typeof CHARSETS] || CHARSETS.katakana
    }

    const initCanvas = (container: HTMLElement) => {
        if (initialized) return

        canvas = document.createElement('canvas')
        canvas.className = `${className}-canvas`
        canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
        `

        container.style.position = 'relative'
        container.insertBefore(canvas, container.firstChild)

        ctx = canvas.getContext('2d')

        resizeCanvas(container)
        initialized = true

        if (merged.autoStart) {
            startAnimation()
        }
    }

    const resizeCanvas = (container: HTMLElement) => {
        if (!canvas || !ctx) return

        const rect = container.getBoundingClientRect()
        canvas.width = rect.width
        canvas.height = rect.height

        // Initialize columns
        const numColumns = merged.columns === 'auto'
            ? Math.floor(canvas.width / merged.fontSize)
            : merged.columns

        columns = Array(numColumns).fill(1).map(() => randomInt(0, canvas!.height / merged.fontSize))
    }

    const draw = () => {
        if (!canvas || !ctx) return

        const charset = getCharset()

        // Fade effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Draw characters
        ctx.fillStyle = merged.color
        ctx.font = `${merged.fontSize}px monospace`

        if (merged.glow) {
            ctx.shadowBlur = 8
            ctx.shadowColor = merged.color
        }

        columns.forEach((y, i) => {
            const char = charset[randomInt(0, charset.length - 1)]
            const x = i * merged.fontSize

            // Random opacity for flickering effect
            ctx!.globalAlpha = random(0.5, merged.opacity)
            ctx!.fillText(char, x, y * merged.fontSize)

            // Reset column when it reaches bottom (with random chance)
            if (y * merged.fontSize > canvas!.height && Math.random() > 0.975) {
                columns[i] = 0
            }

            columns[i]++
        })

        ctx.globalAlpha = 1
    }

    const startAnimation = () => {
        const speed = 11 - merged.speed // Invert so higher = faster
        let lastTime = 0

        const animate = (time: number) => {
            if (time - lastTime > speed * 10) {
                draw()
                lastTime = time
            }
            animationFrame = requestAnimationFrame(animate)
        }

        animationFrame = requestAnimationFrame(animate)
    }

    const stopAnimation = () => {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame)
            animationFrame = null
        }
    }

    const cleanup = () => {
        stopAnimation()
        if (canvas && canvas.parentNode) {
            canvas.parentNode.removeChild(canvas)
        }
        canvas = null
        ctx = null
        initialized = false
    }

    // Mouse enter handler to initialize
    const onMouseEnter = (event: MouseEvent) => {
        const target = event.currentTarget as HTMLElement
        initCanvas(target)
    }

    return createSimpleEffectResult({
        className,
        onMouseEnter,
        cleanup,
    })
}

function injectMatrixStyles(className: string, options: Required<SparkMatrixOptions>): void {
    if (!isBrowser()) return

    const styleId = `spark-matrix-style-${className}`
    if (document.getElementById(styleId)) return

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `
.${className} {
    position: relative;
    overflow: hidden;
}

.${className} > *:not(.${className}-canvas) {
    position: relative;
    z-index: 1;
}

.spark-matrix-static {
    /* Fallback styles */
}

@media (prefers-reduced-motion: reduce) {
    .${className}-canvas {
        display: none !important;
    }
}
`
    document.head.appendChild(style)
}

export default matrix
