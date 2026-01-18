/**
 * sparkfx - Premium micro-interactions
 * Typewriter effect - Character by character reveal
 */

import type { SparkBaseOptions, SparkResult } from '../../core/types'
import { mergeOptions, shouldAnimate } from '../../core/engine'
import { injectBaseStyles } from '../../core/styles'
import clsx from 'clsx'

interface TypewriterOptions extends SparkBaseOptions {
    speed?: number
    cursor?: boolean
    cursorChar?: string
}

const defaultOptions: Partial<TypewriterOptions> = {
    trigger: 'click',
    duration: 50,
    speed: 50,
    cursor: true,
    cursorChar: '|',
}

function injectTypewriterStyles() {
    if (document.getElementById('sparkfx-typewriter-styles')) return

    const style = document.createElement('style')
    style.id = 'sparkfx-typewriter-styles'
    style.textContent = `
        .sparkfx-typewriter-cursor {
            animation: sparkfx-cursor-blink 0.8s infinite;
            margin-left: 2px;
            font-weight: 100;
        }
        
        @keyframes sparkfx-cursor-blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
    `
    document.head.appendChild(style)
}

export function typewriter(options?: TypewriterOptions): SparkResult {
    const opts = mergeOptions(options, defaultOptions) as Required<TypewriterOptions>

    injectBaseStyles()
    injectTypewriterStyles()

    if (!shouldAnimate(opts)) {
        return { className: 'sparkfx-effect sparkfx-reduced-motion' }
    }

    let isTyping = false
    let originalText = ''
    let cursorEl: HTMLElement | null = null

    const startTyping = (e: Event) => {
        if (isTyping) return
        isTyping = true

        const target = e.currentTarget as HTMLElement
        originalText = originalText || target.textContent || ''
        target.textContent = ''

        if (opts.cursor) {
            cursorEl = document.createElement('span')
            cursorEl.className = 'sparkfx-typewriter-cursor'
            cursorEl.textContent = opts.cursorChar
            target.appendChild(cursorEl)
        }

        let i = 0
        const type = () => {
            if (i < originalText.length) {
                if (cursorEl) target.insertBefore(document.createTextNode(originalText[i]), cursorEl)
                else target.textContent += originalText[i]
                i++
                setTimeout(type, opts.speed)
            } else {
                if (cursorEl) {
                    setTimeout(() => {
                        cursorEl?.remove()
                        cursorEl = null
                    }, 1500)
                }
                isTyping = false
            }
        }

        type()
    }

    return {
        className: clsx('sparkfx-effect', 'sparkfx-typewriter'),
        onClick: opts.trigger === 'click' ? startTyping : undefined,
        onMouseEnter: opts.trigger === 'hover' ? startTyping : undefined,
    }
}
