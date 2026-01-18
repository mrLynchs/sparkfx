/**
 * sparkfx - Vue Adapter
 * Composable and directive for Vue 3 integration
 */

import { onMounted, onUnmounted, ref, watch } from 'vue'
import { spark } from '../index'
import type { SparkEffectName, SparkBaseOptions, SparkResult } from '../core/types'

/**
 * Vue composable for applying a spark effect
 */
export function useSpark(effectName: SparkEffectName, options?: SparkBaseOptions) {
    const targetRef = ref<HTMLElement | null>(null)
    let result: SparkResult | null = null

    const setup = () => {
        if (!targetRef.value) return
        const el = targetRef.value

        const effectFn = (spark as any)[effectName]
        if (typeof effectFn !== 'function') return

        result = effectFn(options)
        if (!result) return

        if (result.className) el.classList.add(...result.className.split(' '))
        if (result.style) {
            Object.entries(result.style).forEach(([k, v]) => el.style.setProperty(k, String(v)))
        }

        if (result.onMouseEnter) el.addEventListener('mouseenter', result.onMouseEnter)
        if (result.onMouseLeave) el.addEventListener('mouseleave', result.onMouseLeave)
        if (result.onClick) el.addEventListener('click', result.onClick)
    }

    onMounted(setup)

    onUnmounted(() => {
        if (result?.destroy) result.destroy()
    })

    return targetRef
}

/**
 * Vue directive v-spark
 */
export const vSpark = {
    mounted(el: HTMLElement, binding: any) {
        const name = binding.value?.name || (typeof binding.value === 'string' ? binding.value : null)
        if (!name) return

        const effectFn = (spark as any)[name]
        if (typeof effectFn !== 'function') return

        const res = effectFn(binding.value?.options)
        if (res.className) el.classList.add(...res.className.split(' '))
        if (res.onMouseEnter) el.addEventListener('mouseenter', res.onMouseEnter)
        // ... other events similarly
    }
}
