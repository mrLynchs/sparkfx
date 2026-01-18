/**
 * sparkfx - React Adapter
 * Hooks and components for React integration
 */

import { useEffect, useRef, useMemo } from 'react'
import { spark } from '../index'
import type { SparkEffectName, SparkBaseOptions, SparkResult } from '../core/types'
import clsx from 'clsx'

/**
 * Hook to apply a single spark effect to a ref
 * @param effectName Name of the effect to apply
 * @param options Effect options
 * @returns React ref to attach to the target element
 */
export function useSpark<T extends HTMLElement = HTMLElement>(
    effectName: SparkEffectName,
    options?: SparkBaseOptions
) {
    const ref = useRef<T>(null)

    useEffect(() => {
        if (!ref.current) return

        // Apply the effect
        const effectFn = (spark as any)[effectName]
        if (typeof effectFn !== 'function') return

        const result = effectFn(options) as SparkResult
        const element = ref.current

        // Apply class
        if (result.className) {
            const classes = result.className.split(' ')
            element.classList.add(...classes)
        }

        // Apply styles
        if (result.style) {
            Object.entries(result.style).forEach(([key, value]) => {
                element.style.setProperty(key, String(value))
            })
        }

        // Apply events
        const cleanups: (() => void)[] = []

        const addEvent = (name: string, handler?: (e: any) => void) => {
            if (!handler) return
            const eventName = name.replace(/^on/, '').toLowerCase()
            element.addEventListener(eventName, handler)
            cleanups.push(() => element.removeEventListener(eventName, handler))
        }

        addEvent('mouseenter', result.onMouseEnter)
        addEvent('mouseleave', result.onMouseLeave)
        addEvent('mousemove', result.onMouseMove)
        addEvent('click', result.onClick)
        addEvent('focus', result.onFocus)
        addEvent('blur', result.onBlur)

        return () => {
            cleanups.forEach(c => c())
            if (result.destroy) result.destroy()
            if (result.className) {
                element.classList.remove(...result.className.split(' '))
            }
        }
    }, [effectName, JSON.stringify(options)])

    return ref
}

/**
 * Hook for multiple effects
 */
export function useSparkMultiple<T extends HTMLElement = HTMLElement>(
    effects: { name: SparkEffectName; options?: SparkBaseOptions }[]
) {
    const ref = useRef<T>(null)

    useEffect(() => {
        if (!ref.current) return
        const element = ref.current
        const allCleanups: (() => void)[] = []

        effects.forEach(({ name, options }) => {
            const effectFn = (spark as any)[name]
            if (typeof effectFn !== 'function') return

            const result = effectFn(options) as SparkResult

            if (result.className) {
                element.classList.add(...result.className.split(' '))
            }

            if (result.style) {
                Object.entries(result.style).forEach(([key, value]) => {
                    element.style.setProperty(key, String(value))
                })
            }

            const addEvent = (n: string, h?: (e: any) => void) => {
                if (!h) return
                const ev = n.replace(/^on/, '').toLowerCase()
                element.addEventListener(ev, h)
                allCleanups.push(() => element.removeEventListener(ev, h))
            }

            addEvent('mouseenter', result.onMouseEnter)
            addEvent('mouseleave', result.onMouseLeave)
            addEvent('mousemove', result.onMouseMove)
            addEvent('click', result.onClick)

            allCleanups.push(() => {
                if (result.destroy) result.destroy()
                if (result.className) element.classList.remove(...result.className.split(' '))
            })
        })

        return () => allCleanups.forEach(c => c())
    }, [JSON.stringify(effects)])

    return ref
}
