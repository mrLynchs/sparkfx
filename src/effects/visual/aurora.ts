/**
 * Aurora Effect
 * Northern lights style color wave animation
 * 
 * @module effects/visual/aurora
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

export interface SparkAuroraOptions extends SparkBaseOptions {
    /** Aurora colors. Default: ['#00ffa3', '#00d4ff', '#a855f7'] */
    colors?: string[]

    /** Animation duration in ms. Default: 8000 */
    duration?: number

    /** Animation type: 'background' | 'border' | 'text'. Default: 'background' */
    type?: 'background' | 'border' | 'text'

    /** Blur intensity. Default: 40 */
    blur?: number

    /** Opacity of the aurora effect. Default: 0.6 */
    opacity?: number

    /** Movement style: 'wave' | 'pulse' | 'drift'. Default: 'wave' */
    movement?: 'wave' | 'pulse' | 'drift'
}

// ============================================================================
// CONSTANTS
// ============================================================================

const AURORA_DEFAULTS: Partial<SparkAuroraOptions> = {
    colors: ['#00ffa3', '#00d4ff', '#a855f7'],
    duration: 8000,
    type: 'background',
    blur: 40,
    opacity: 0.6,
    movement: 'wave',
}

// ============================================================================
// AURORA EFFECT
// ============================================================================

export function aurora(options?: SparkAuroraOptions): SparkEffectResult {
    const merged = mergeOptions(options, AURORA_DEFAULTS) as Required<SparkAuroraOptions>

    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-aurora-static',
        })
    }

    const animationId = generateAnimationId('aurora')
    const keyframes = buildAuroraKeyframes(merged)

    injectAnimation(animationId, keyframes)

    const className = injectAuroraStyles(animationId, merged)

    return createSimpleEffectResult({
        className,
    })
}

function buildAuroraKeyframes(options: Required<SparkAuroraOptions>): string {
    const { movement } = options

    switch (movement) {
        case 'wave':
            return `
                0% { background-position: 0% 50%; }
                25% { background-position: 50% 100%; }
                50% { background-position: 100% 50%; }
                75% { background-position: 50% 0%; }
                100% { background-position: 0% 50%; }
            `
        case 'pulse':
            return `
                0% { background-size: 200% 200%; opacity: 0.5; }
                50% { background-size: 300% 300%; opacity: 0.8; }
                100% { background-size: 200% 200%; opacity: 0.5; }
            `
        case 'drift':
            return `
                0% { background-position: 0% 0%; filter: hue-rotate(0deg); }
                33% { background-position: 100% 50%; filter: hue-rotate(60deg); }
                66% { background-position: 50% 100%; filter: hue-rotate(-60deg); }
                100% { background-position: 0% 0%; filter: hue-rotate(0deg); }
            `
        default:
            return ''
    }
}

function injectAuroraStyles(animationId: string, options: Required<SparkAuroraOptions>): string {
    if (!isBrowser()) return `spark-aurora-${animationId}`

    const className = `spark-aurora-${animationId}`
    const styleId = `spark-aurora-style-${animationId}`

    if (document.getElementById(styleId)) return className

    const gradient = `linear-gradient(135deg, ${options.colors.join(', ')})`

    let effectStyles = ''

    switch (options.type) {
        case 'background':
            effectStyles = `
                background: ${gradient};
                background-size: 400% 400%;
            `
            break
        case 'border':
            effectStyles = `
                border: 3px solid transparent;
                background-image: linear-gradient(var(--spark-bg, #0a0a0c), var(--spark-bg, #0a0a0c)), ${gradient};
                background-origin: border-box;
                background-clip: padding-box, border-box;
                background-size: 100% 100%, 400% 400%;
            `
            break
        case 'text':
            effectStyles = `
                background: ${gradient};
                background-size: 400% 400%;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            `
            break
    }

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `
.${className} {
    position: relative;
    ${effectStyles}
    animation: ${animationId} ${options.duration}ms ease infinite;
}

/* Aurora glow overlay for background type */
${options.type === 'background' ? `
.${className}::before {
    content: '';
    position: absolute;
    inset: -${options.blur}px;
    background: inherit;
    filter: blur(${options.blur}px);
    opacity: ${options.opacity};
    z-index: -1;
    animation: inherit;
}
` : ''}

.spark-aurora-static {
    background: ${options.colors[0]};
}

@media (prefers-reduced-motion: reduce) {
    .${className} {
        animation: none !important;
    }
    .${className}::before {
        animation: none !important;
    }
}
`
    document.head.appendChild(style)

    return className
}

export default aurora
