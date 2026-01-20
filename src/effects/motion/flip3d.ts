/**
 * Flip3D Effect
 * 3D card flip animation on hover or click
 * 
 * @module effects/motion/flip3d
 * @version 1.2.0
 */

import { SparkBaseOptions, SparkEffectResult } from '../../core/types'
import { mergeOptions, shouldAnimate, createSimpleEffectResult } from '../../core/engine'
import { shouldReduceMotion } from '../../core/a11y'
import { isBrowser, generateAnimationId } from '../../core/utils'

// ============================================================================
// TYPES
// ============================================================================

export interface SparkFlip3DOptions extends SparkBaseOptions {
    /** Flip direction: 'horizontal' | 'vertical'. Default: 'horizontal' */
    direction?: 'horizontal' | 'vertical'

    /** Animation duration in ms. Default: 600 */
    duration?: number

    /** Perspective distance in pixels. Default: 1000 */
    perspective?: number

    /** Easing function. Default: 'ease-in-out' */
    easing?: string

    /** Trigger: 'hover' | 'click'. Default: 'hover' */
    trigger?: 'hover' | 'click'

    /** Flip angle in degrees. Default: 180 */
    angle?: number

    /** Add shadow during flip. Default: true */
    shadow?: boolean

    /** Scale during flip for 3D depth. Default: 1.05 */
    midScale?: number
}

// ============================================================================
// CONSTANTS
// ============================================================================

const FLIP3D_DEFAULTS: Partial<SparkFlip3DOptions> = {
    direction: 'horizontal',
    duration: 600,
    perspective: 1000,
    easing: 'ease-in-out',
    trigger: 'hover',
    angle: 180,
    shadow: true,
    midScale: 1.05,
}

// ============================================================================
// FLIP3D EFFECT
// ============================================================================

export function flip3d(options?: SparkFlip3DOptions): SparkEffectResult {
    const merged = mergeOptions(options, FLIP3D_DEFAULTS) as Required<SparkFlip3DOptions>

    // Check if we should animate
    if (!shouldAnimate(merged) || shouldReduceMotion()) {
        return createSimpleEffectResult({
            className: 'spark-flip3d-static',
        })
    }

    // Generate unique animation name
    const animationId = generateAnimationId('flip3d')
    const className = `spark-flip3d-${animationId}`

    // Inject styles
    injectFlip3DStyles(className, merged)

    // State for click trigger
    let isFlipped = false

    // Click handler
    const onClick = (event: MouseEvent) => {
        if (merged.trigger !== 'click') return

        const target = event.currentTarget as HTMLElement
        isFlipped = !isFlipped

        if (isFlipped) {
            target.classList.add(`${className}-flipped`)
        } else {
            target.classList.remove(`${className}-flipped`)
        }
    }

    return createSimpleEffectResult({
        className,
        onClick: merged.trigger === 'click' ? onClick : undefined,
        style: {
            perspective: `${merged.perspective}px`,
            transformStyle: 'preserve-3d',
        },
    })
}

// ============================================================================
// STYLE INJECTION
// ============================================================================

function injectFlip3DStyles(className: string, options: Required<SparkFlip3DOptions>): void {
    if (!isBrowser()) return

    const styleId = `spark-flip3d-style-${className}`
    if (document.getElementById(styleId)) return

    const rotateAxis = options.direction === 'horizontal' ? 'Y' : 'X'
    const shadowStyle = options.shadow
        ? `box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);`
        : ''

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `
.${className} {
    perspective: ${options.perspective}px;
    transform-style: preserve-3d;
    transition: transform ${options.duration}ms ${options.easing};
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
}

/* Hover trigger */
.${className}:hover {
    ${options.trigger === 'hover' ? `transform: rotate${rotateAxis}(${options.angle}deg);` : ''}
}

/* Click trigger - flipped state */
.${className}-flipped {
    transform: rotate${rotateAxis}(${options.angle}deg);
}

/* Mid-flip enhancement */
.${className}:hover,
.${className}-flipped {
    ${shadowStyle}
}

/* For card with front and back faces */
.${className} .spark-flip-front,
.${className} .spark-flip-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
}

.${className} .spark-flip-back {
    transform: rotate${rotateAxis}(${options.angle}deg);
}

.spark-flip3d-static {
    /* Fallback for reduced motion */
}

@media (prefers-reduced-motion: reduce) {
    .${className},
    .${className}:hover,
    .${className}-flipped {
        transform: none !important;
        transition: opacity 200ms ease !important;
    }
    
    .${className}:hover,
    .${className}-flipped {
        opacity: 0.8;
    }
}
`
    document.head.appendChild(style)
}

export default flip3d
