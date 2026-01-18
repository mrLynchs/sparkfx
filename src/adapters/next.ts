/**
 * sparkfx - Next.js Adapter
 * SSR-safe hooks for Next.js applications
 */

'use client'

import { useSpark as useSparkReact } from './react'
import { useEffect, useState } from 'react'
import type { SparkEffectName, SparkBaseOptions } from '../core/types'

/**
 * SSR-safe useSpark hook for Next.js (Client Component)
 */
export function useSpark<T extends HTMLElement = HTMLElement>(
    effectName: SparkEffectName,
    options?: SparkBaseOptions
) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const ref = useSparkReact<T>(effectName, options)

    // Only return the ref if we are on the client
    return mounted ? ref : { current: null }
}
