/**
 * sparkfx - Premium micro-interactions
 * Hologram effect - Futuristic RGB shift and scanlines
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles, generateCSSVars } from '../../core/styles'
import clsx from 'clsx'

interface HologramOptions extends SparkBaseOptions {
    intensity?: number
    scanlineOpacity?: number
}

const defaultOptions: Partial<HologramOptions> = {
    trigger: 'hover',
    duration: 300,
    intensity: 1,
    scanlineOpacity: 0.1,
}

function injectHologramStyles() {
    if (document.getElementById('sparkfx-hologram-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-hologram-styles'
    style.textContent = `
        @keyframes sparkfx-hologram-flicker {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.95; }
            25%, 75% { opacity: 0.98; }
        }
        
        @keyframes sparkfx-hologram-scanline {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
        }
        
        .sparkfx-hologram {
            position: relative;
            overflow: hidden;
        }
        
        .sparkfx-hologram::before {
            content: '';
            position: absolute;
            inset: 0;
            background: repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(0, 255, 255, 0.03) 2px,
                rgba(0, 255, 255, 0.03) 4px
            );
            pointer-events: none;
            z-index: 10;
        }
        
        .sparkfx-hologram-active {
            animation: sparkfx-hologram-flicker 0.15s infinite;
            text-shadow: 
                2px 0 rgba(255, 0, 0, 0.5),
                -2px 0 rgba(0, 255, 255, 0.5);
            filter: brightness(1.1) contrast(1.05);
        }
        
        .sparkfx-hologram-scanline {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 8px;
            background: linear-gradient(
                180deg,
                transparent,
                rgba(0, 255, 255, 0.15),
                transparent
            );
            pointer-events: none;
            z-index: 11;
            animation: sparkfx-hologram-scanline 2s linear infinite;
        }
    `
    document.head.appendChild(style)
}

export function hologram(options?: HologramOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<HologramOptions>

    injectBaseStyles()
    injectHologramStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    let scanlineElement: HTMLElement | null = null

    const activate = (e: Event) => {
        const target = e.currentTarget as HTMLElement
        target.classList.add('sparkfx-hologram-active')

        if (!scanlineElement) {
            scanlineElement = document.createElement('span')
            scanlineElement.className = 'sparkfx-hologram-scanline'
            target.appendChild(scanlineElement)
        }
    }

    const deactivate = (e: Event) => {
        const target = e.currentTarget as HTMLElement
        target.classList.remove('sparkfx-hologram-active')

        if (scanlineElement) {
            scanlineElement.remove()
            scanlineElement = null
        }
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-hologram'),
        style: generateCSSVars(opts),
        onMouseEnter: opts.trigger === 'hover' ? activate : undefined,
        onMouseLeave: opts.trigger === 'hover' ? deactivate : undefined,
    }
}
