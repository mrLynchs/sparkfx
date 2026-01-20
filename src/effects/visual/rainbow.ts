/**
 * Rainbow Effect
 * Animated rainbow gradient cycling
 * 
 * @module effects/visual/rainbow
 * @version 1.2.0
 */

import { SparkBaseOptions, SparkEffectResult } from '../../core/types'
import { mergeOptions, shouldAnimate, createSimpleEffectResult } from '../../core/engine'
import { injectAnimation } from '../../core/styles'
import { shouldReduceMotion } from '../../core/a11y'
import { isBrowser, generateAnimationId } from '../../core/utils'

// ============================================================================
// TYPES
// ============================================================================

export interface SparkRainbowOptions extends SparkBaseOptions {
    /** Animation duration in ms. Default: 3000 */
    duration?: number

    /** Apply to: 'background' | 'border' | 'text' | 'shadow'. Default: 'background' */
    type?: 'background' | 'border' | 'text' | 'shadow'

    /** Rotation style: 'smooth' | 'stepped'. Default: 'smooth' */
    style?: 'smooth' | 'stepped'

    /** Saturation (0-100). Default: 100 */
    saturation?: number

    /** Lightness (0-100). Default: 50 */
    lightness?: number

    /** Angle of gradient in degrees. Default: 90 */
    angle?: number

    /** Pause on hover. Default: false */
    pauseOnHover?: boolean
}

// ============================================================================
// CONSTANTS
// ============================================================================

const RAINBOW_DEFAULTS: Partial<SparkRainbowOptions> = {
    duration: 3000,
    type: 'background',
    style: 'smooth',
    saturation: 100,
    lightness: 50,
    angle: 90,
    pauseOnHover: false,
}

// ============================================================================
// RAINBOW EFFECT
// ============================================================================

export function rainbow(options?: SparkRainbowOptions): SparkEffectResult {
    const merged = mergeOptions(options, RAINBOW_DEFAULTS) as Required<SparkRainbowOptions>

    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-rainbow-static',
        })
    }

    const animationId = generateAnimationId('rainbow')
    const keyframes = buildRainbowKeyframes(merged)

    injectAnimation(animationId, keyframes)

    const className = injectRainbowStyles(animationId, merged)

    return createSimpleEffectResult({
        className,
    })
}

function buildRainbowKeyframes(options: Required<SparkRainbowOptions>): string {
    const { style, saturation, lightness, type } = options

    if (style === 'stepped') {
        // Stepped through distinct colors
        const colors = [
            `hsl(0, ${saturation}%, ${lightness}%)`,    // Red
            `hsl(30, ${saturation}%, ${lightness}%)`,   // Orange
            `hsl(60, ${saturation}%, ${lightness}%)`,   // Yellow
            `hsl(120, ${saturation}%, ${lightness}%)`,  // Green
            `hsl(180, ${saturation}%, ${lightness}%)`,  // Cyan
            `hsl(240, ${saturation}%, ${lightness}%)`,  // Blue
            `hsl(300, ${saturation}%, ${lightness}%)`,  // Magenta
        ]

        let keyframes = ''
        colors.forEach((color, i) => {
            const percent = (i / colors.length) * 100
            keyframes += `${percent}% { ${getColorProperty(type, color)} }\n`
        })
        keyframes += `100% { ${getColorProperty(type, colors[0])} }`

        return keyframes
    }

    // Smooth hue rotation
    return `
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    `
}

function getColorProperty(type: string, color: string): string {
    switch (type) {
        case 'background':
            return `background-color: ${color};`
        case 'border':
            return `border-color: ${color};`
        case 'text':
            return `color: ${color};`
        case 'shadow':
            return `box-shadow: 0 0 20px ${color}, 0 0 40px ${color};`
        default:
            return ''
    }
}

function injectRainbowStyles(animationId: string, options: Required<SparkRainbowOptions>): string {
    if (!isBrowser()) return `spark-rainbow-${animationId}`

    const className = `spark-rainbow-${animationId}`
    const styleId = `spark-rainbow-style-${animationId}`

    if (document.getElementById(styleId)) return className

    const { type, angle, saturation, lightness, style } = options

    // Base gradient for smooth style
    const rainbowGradient = `linear-gradient(
        ${angle}deg,
        hsl(0, ${saturation}%, ${lightness}%),
        hsl(60, ${saturation}%, ${lightness}%),
        hsl(120, ${saturation}%, ${lightness}%),
        hsl(180, ${saturation}%, ${lightness}%),
        hsl(240, ${saturation}%, ${lightness}%),
        hsl(300, ${saturation}%, ${lightness}%),
        hsl(360, ${saturation}%, ${lightness}%)
    )`

    let typeStyles = ''

    if (style === 'smooth') {
        switch (type) {
            case 'background':
                typeStyles = `
                    background: ${rainbowGradient};
                    background-size: 200% 200%;
                `
                break
            case 'border':
                typeStyles = `
                    border: 3px solid;
                    border-image: ${rainbowGradient} 1;
                `
                break
            case 'text':
                typeStyles = `
                    background: ${rainbowGradient};
                    background-size: 200% 200%;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                `
                break
            case 'shadow':
                typeStyles = `
                    box-shadow: 0 0 20px hsl(0, ${saturation}%, ${lightness}%);
                `
                break
        }
    }

    const stylesheet = document.createElement('style')
    stylesheet.id = styleId
    stylesheet.textContent = `
.${className} {
    ${typeStyles}
    animation: ${animationId} ${options.duration}ms linear infinite;
}

${options.pauseOnHover ? `
.${className}:hover {
    animation-play-state: paused;
}
` : ''}

.spark-rainbow-static {
    background: linear-gradient(${angle}deg, red, orange, yellow, green, blue, indigo, violet);
}

@media (prefers-reduced-motion: reduce) {
    .${className} {
        animation: none !important;
        filter: none !important;
    }
}
`
    document.head.appendChild(stylesheet)

    return className
}

export default rainbow
