/**
 * Combine API
 * Combine multiple effects on a single element
 * 
 * @module api/combine
 * @version 1.2.0
 */

import { SparkEffectResult } from '../core/types'

/**
 * Combine multiple sparkfx effects into one
 * 
 * @example
 * const fx = combine([
 *   spark.glow({ color: '#00ffa3' }),
 *   spark.bounce(),
 *   spark.shimmer()
 * ])
 * element.classList.add(fx.className)
 */
export function combine(effects: SparkEffectResult[]): SparkEffectResult {
    if (effects.length === 0) {
        return {
            className: '',
        }
    }

    // Merge class names
    const classNames = effects
        .map(e => e.className)
        .filter(Boolean)
        .join(' ')

    // Merge styles
    const mergedStyle: Record<string, string> = {}
    effects.forEach(effect => {
        if (effect.style) {
            Object.assign(mergedStyle, effect.style)
        }
    })

    // Combine event handlers
    const combinedOnMouseEnter = (event: MouseEvent) => {
        effects.forEach(effect => {
            if (effect.onMouseEnter) {
                effect.onMouseEnter(event)
            }
        })
    }

    const combinedOnMouseLeave = (event: MouseEvent) => {
        effects.forEach(effect => {
            if (effect.onMouseLeave) {
                effect.onMouseLeave(event)
            }
        })
    }

    const combinedOnMouseMove = (event: MouseEvent) => {
        effects.forEach(effect => {
            if (effect.onMouseMove) {
                effect.onMouseMove(event)
            }
        })
    }

    const combinedOnClick = (event: MouseEvent) => {
        effects.forEach(effect => {
            if (effect.onClick) {
                effect.onClick(event)
            }
        })
    }

    // Combine cleanup functions
    const combinedCleanup = () => {
        effects.forEach(effect => {
            if (effect.cleanup) {
                effect.cleanup()
            }
        })
    }

    // Check if any effect has handlers
    const hasMouseEnter = effects.some(e => e.onMouseEnter)
    const hasMouseLeave = effects.some(e => e.onMouseLeave)
    const hasMouseMove = effects.some(e => e.onMouseMove)
    const hasClick = effects.some(e => e.onClick)
    const hasCleanup = effects.some(e => e.cleanup)

    return {
        className: classNames,
        style: Object.keys(mergedStyle).length > 0 ? mergedStyle : undefined,
        onMouseEnter: hasMouseEnter ? combinedOnMouseEnter : undefined,
        onMouseLeave: hasMouseLeave ? combinedOnMouseLeave : undefined,
        onMouseMove: hasMouseMove ? combinedOnMouseMove : undefined,
        onClick: hasClick ? combinedOnClick : undefined,
        cleanup: hasCleanup ? combinedCleanup : undefined,
    }
}

export default combine
