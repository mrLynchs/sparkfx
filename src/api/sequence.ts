/**
 * Sequence API
 * Chain animations in sequence
 * 
 * @module api/sequence
 * @version 1.2.0
 */

import { SparkEffectResult } from '../core/types'
import { isBrowser } from '../core/utils'

// ============================================================================
// TYPES
// ============================================================================

export interface SequenceStep {
    /** Effect to apply */
    effect: SparkEffectResult

    /** Delay before this step in ms. Default: 0 */
    delay?: number

    /** Duration of this step in ms. Default: 300 */
    duration?: number

    /** Callback when step starts */
    onStart?: () => void

    /** Callback when step ends */
    onEnd?: () => void
}

export interface SequenceOptions {
    /** Loop the sequence. Default: false */
    loop?: boolean

    /** Number of loops (-1 for infinite). Default: 1 */
    loopCount?: number

    /** Delay between loops in ms. Default: 0 */
    loopDelay?: number

    /** Callback when sequence completes */
    onComplete?: () => void
}

export interface SequenceController {
    /** Start the sequence */
    play: () => void

    /** Pause the sequence */
    pause: () => void

    /** Stop and reset the sequence */
    stop: () => void

    /** Get current step index */
    getCurrentStep: () => number

    /** Check if sequence is playing */
    isPlaying: () => boolean
}

// ============================================================================
// SEQUENCE
// ============================================================================

/**
 * Create an animation sequence
 * 
 * @example
 * const seq = sequence([
 *   { effect: spark.fade(), delay: 0, duration: 300 },
 *   { effect: spark.bounce(), delay: 100, duration: 500 },
 *   { effect: spark.glow(), delay: 200, duration: 400 }
 * ], { loop: true })
 * 
 * // Apply to element and start
 * seq.play()
 */
export function sequence(
    element: HTMLElement | null,
    steps: SequenceStep[],
    options: SequenceOptions = {}
): SequenceController {
    const opts = {
        loop: false,
        loopCount: 1,
        loopDelay: 0,
        ...options,
    }

    let currentStepIndex = 0
    let playing = false
    let loopsCompleted = 0
    let timeoutId: ReturnType<typeof setTimeout> | null = null
    let appliedClasses: string[] = []

    const cleanupCurrentStep = () => {
        if (element && appliedClasses.length > 0) {
            appliedClasses.forEach(cls => {
                cls.split(' ').forEach(c => c && element.classList.remove(c))
            })
            appliedClasses = []
        }
    }

    const applyStep = (step: SequenceStep) => {
        if (!element || !isBrowser()) return

        // Apply effect
        if (step.effect.className) {
            step.effect.className.split(' ').forEach(cls => {
                if (cls) element.classList.add(cls)
            })
            appliedClasses.push(step.effect.className)
        }

        if (step.effect.style) {
            Object.entries(step.effect.style).forEach(([key, value]) => {
                element.style.setProperty(key, String(value))
            })
        }

        // Trigger onStart callback
        if (step.onStart) {
            step.onStart()
        }
    }

    const executeStep = (index: number) => {
        if (!playing || index >= steps.length) {
            // Sequence complete
            if (opts.loop && (opts.loopCount === -1 || loopsCompleted < opts.loopCount - 1)) {
                // Loop
                loopsCompleted++
                timeoutId = setTimeout(() => {
                    currentStepIndex = 0
                    cleanupCurrentStep()
                    executeStep(0)
                }, opts.loopDelay)
            } else {
                // Done
                playing = false
                if (options.onComplete) {
                    options.onComplete()
                }
            }
            return
        }

        const step = steps[index]
        currentStepIndex = index

        // Wait for delay, then apply
        timeoutId = setTimeout(() => {
            applyStep(step)

            // Wait for duration, then next step
            timeoutId = setTimeout(() => {
                if (step.onEnd) {
                    step.onEnd()
                }
                cleanupCurrentStep()
                executeStep(index + 1)
            }, step.duration || 300)
        }, step.delay || 0)
    }

    const play = () => {
        if (playing) return
        playing = true
        executeStep(currentStepIndex)
    }

    const pause = () => {
        playing = false
        if (timeoutId) {
            clearTimeout(timeoutId)
            timeoutId = null
        }
    }

    const stop = () => {
        pause()
        currentStepIndex = 0
        loopsCompleted = 0
        cleanupCurrentStep()
    }

    const getCurrentStep = () => currentStepIndex
    const isPlaying = () => playing

    return {
        play,
        pause,
        stop,
        getCurrentStep,
        isPlaying,
    }
}

export default sequence
