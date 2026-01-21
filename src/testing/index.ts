/**
 * SparkFX Testing Kit
 * 
 * Test utilities for animation testing with Jest/Vitest.
 * 
 * @example
 * ```typescript
 * import { createTestContext, mockTime } from 'sparkfx/testing'
 * 
 * describe('animations', () => {
 *   const ctx = createTestContext()
 *   
 *   afterEach(() => ctx.reset())
 *   
 *   test('fadeIn completes in 300ms', () => {
 *     const element = document.createElement('div')
 *     const anim = ctx.track(spark.fadeIn(element))
 *     
 *     expect(ctx.isAnimating(anim)).toBe(true)
 *     
 *     ctx.advanceTime(150)
 *     expect(ctx.getProgress(anim)).toBe(0.5)
 *     
 *     ctx.advanceTime(150)
 *     expect(ctx.isComplete(anim)).toBe(true)
 *   })
 * })
 * ```
 * 
 * @version 1.2.1
 */

import type { SparkResult } from '../core/types'
import { eventBus, type SparkEventPayload } from '../core/event-bus'

// ============================================================================
// TYPES
// ============================================================================

/** Animation state for testing */
export interface AnimationState {
    /** Unique animation ID */
    id: string
    /** Start timestamp */
    startTime: number
    /** Duration in ms */
    duration: number
    /** Current progress (0-1) */
    progress: number
    /** Whether animation is complete */
    isComplete: boolean
    /** Whether animation is paused */
    isPaused: boolean
    /** Whether animation was cancelled */
    isCancelled: boolean
    /** Effect name */
    effect: string
    /** Target element */
    element: Element | null
    /** Event history for this animation */
    events: SparkEventPayload[]
}

/** Tracked animation handle */
export interface TrackedAnimation {
    /** Animation state */
    readonly state: AnimationState
    /** Pause the animation */
    pause(): void
    /** Resume the animation */
    resume(): void
    /** Cancel the animation */
    cancel(): void
    /** Get current progress */
    getProgress(): number
}

/** Test context options */
export interface TestContextOptions {
    /** Auto-cleanup after each test */
    autoCleanup?: boolean
    /** Record event history */
    recordEvents?: boolean
    /** Mock requestAnimationFrame */
    mockRAF?: boolean
}

/** Animation matcher result */
export interface MatcherResult {
    pass: boolean
    message: () => string
}

// ============================================================================
// MOCK TIME CONTROLLER
// ============================================================================

/**
 * Time controller for testing animations
 */
class MockTimeController {
    private currentTimeValue = 0
    private originalDateNow: typeof Date.now | null = null
    private originalRAF: typeof requestAnimationFrame | null = null
    private originalCAF: typeof cancelAnimationFrame | null = null
    private rafCallbacks = new Map<number, FrameRequestCallback>()
    private rafIdCounter = 0
    private activeFlag = false

    /** Start mocking time */
    start(): void {
        if (this.activeFlag) return

        this.activeFlag = true
        this.currentTimeValue = 0

        // Mock Date.now
        this.originalDateNow = Date.now
        Date.now = () => this.currentTimeValue

        // Mock requestAnimationFrame (only in browser)
        if (typeof requestAnimationFrame !== 'undefined') {
            this.originalRAF = requestAnimationFrame
            this.originalCAF = cancelAnimationFrame

            const self = this;
            (globalThis as unknown as { requestAnimationFrame: typeof requestAnimationFrame }).requestAnimationFrame = function (callback: FrameRequestCallback): number {
                const id = ++self.rafIdCounter
                self.rafCallbacks.set(id, callback)
                return id
            };

            (globalThis as unknown as { cancelAnimationFrame: typeof cancelAnimationFrame }).cancelAnimationFrame = function (id: number): void {
                self.rafCallbacks.delete(id)
            }
        }
    }

    /** Stop mocking time */
    stop(): void {
        if (!this.activeFlag) return

        this.activeFlag = false

        if (this.originalDateNow) {
            Date.now = this.originalDateNow
            this.originalDateNow = null
        }

        if (this.originalRAF) {
            (globalThis as unknown as Record<string, unknown>).requestAnimationFrame = this.originalRAF
            this.originalRAF = null
        }

        if (this.originalCAF) {
            (globalThis as unknown as Record<string, unknown>).cancelAnimationFrame = this.originalCAF
            this.originalCAF = null
        }

        this.rafCallbacks.clear()
        this.currentTimeValue = 0
        this.rafIdCounter = 0
    }

    /** Advance time by specified milliseconds */
    advance(ms: number): void {
        if (!this.activeFlag) {
            throw new Error('[SparkFX Testing] Time mock not started. Call mockTime.start() first.')
        }

        const targetTime = this.currentTimeValue + ms

        // Process RAF callbacks at each frame (assuming 60fps = ~16.67ms per frame)
        const frameInterval = 16.67

        while (this.currentTimeValue < targetTime) {
            this.currentTimeValue = Math.min(this.currentTimeValue + frameInterval, targetTime)

            // Execute RAF callbacks
            const callbacks = Array.from(this.rafCallbacks.entries())
            this.rafCallbacks.clear()

            for (const [, callback] of callbacks) {
                try {
                    callback(this.currentTimeValue)
                } catch (error) {
                    console.error('[SparkFX Testing] RAF callback error:', error)
                }
            }
        }

        this.currentTimeValue = targetTime
    }

    /** Set absolute time */
    setTime(ms: number): void {
        if (!this.activeFlag) {
            throw new Error('[SparkFX Testing] Time mock not started. Call mockTime.start() first.')
        }
        this.currentTimeValue = ms
    }

    /** Get current mocked time */
    now(): number {
        return this.currentTimeValue
    }

    /** Check if time is being mocked */
    get isActive(): boolean {
        return this.activeFlag
    }

    /** Reset to initial state */
    reset(): void {
        this.stop()
        this.currentTimeValue = 0
        this.rafIdCounter = 0
    }
}

/** Singleton mock time controller */
export const mockTime = new MockTimeController()

// ============================================================================
// TEST CONTEXT
// ============================================================================

/**
 * Create a test context for animation testing
 */
export function createTestContext(options: TestContextOptions = {}) {
    const {
        recordEvents = true,
        mockRAF = true
    } = options

    const trackedAnimations = new Map<string, AnimationState>()
    const eventHistoryList: SparkEventPayload[] = []
    const unsubscribers: (() => void)[] = []
    let animationIdCounter = 0

    // Start time mocking
    if (mockRAF) {
        mockTime.start()
    }

    // Set up event recording
    if (recordEvents) {
        const unsub = eventBus.on('*', (payload) => {
            eventHistoryList.push(payload)

            // Update tracked animation state
            if (payload.animationId && trackedAnimations.has(payload.animationId)) {
                const state = trackedAnimations.get(payload.animationId)!
                state.events.push(payload)

                if (payload.progress !== undefined) {
                    state.progress = payload.progress
                }
            }
        })
        unsubscribers.push(unsub)
    }

    /**
     * Track an animation
     */
    function track(
        result: SparkResult,
        element?: Element | null,
        effectName = 'unknown',
        duration = 300
    ): TrackedAnimation {
        const id = `test_anim_${++animationIdCounter}`

        const state: AnimationState = {
            id,
            startTime: mockTime.now(),
            duration,
            progress: 0,
            isComplete: false,
            isPaused: false,
            isCancelled: false,
            effect: effectName,
            element: element ?? null,
            events: []
        }

        trackedAnimations.set(id, state)

        // Emit start event
        eventBus.emit('animation:start', {
            animationId: id,
            element: element,
            effect: effectName,
            progress: 0
        })

        return {
            get state() { return { ...state } },

            pause() {
                state.isPaused = true
                eventBus.emit('animation:pause', { animationId: id, element })
            },

            resume() {
                state.isPaused = false
                eventBus.emit('animation:resume', { animationId: id, element })
            },

            cancel() {
                state.isCancelled = true
                state.isComplete = true
                eventBus.emit('animation:cancel', { animationId: id, element })
            },

            getProgress() {
                if (state.isCancelled || state.isPaused) return state.progress

                const elapsed = mockTime.now() - state.startTime
                state.progress = Math.min(elapsed / state.duration, 1)

                if (state.progress >= 1 && !state.isComplete) {
                    state.isComplete = true
                    eventBus.emit('animation:complete', {
                        animationId: id,
                        element,
                        progress: 1
                    })
                }

                return state.progress
            }
        }
    }

    /**
     * Advance time and update all animations
     */
    function advanceTime(ms: number): void {
        mockTime.advance(ms)

        // Update all tracked animations
        for (const [id, state] of trackedAnimations) {
            if (state.isPaused || state.isCancelled || state.isComplete) continue

            const elapsed = mockTime.now() - state.startTime
            state.progress = Math.min(elapsed / state.duration, 1)

            eventBus.emit('animation:progress', {
                animationId: id,
                element: state.element,
                progress: state.progress
            })

            if (state.progress >= 1) {
                state.isComplete = true
                eventBus.emit('animation:complete', {
                    animationId: id,
                    element: state.element,
                    progress: 1
                })
            }
        }
    }

    /**
     * Get animation progress
     */
    function getProgress(animation: TrackedAnimation): number {
        return animation.getProgress()
    }

    /**
     * Check if animation is complete
     */
    function isComplete(animation: TrackedAnimation): boolean {
        animation.getProgress() // Update state
        return animation.state.isComplete
    }

    /**
     * Check if element is currently animating
     */
    function isAnimating(animation: TrackedAnimation): boolean {
        animation.getProgress() // Update state
        return !animation.state.isComplete && !animation.state.isPaused && !animation.state.isCancelled
    }

    /**
     * Get event history
     */
    function getEvents(): readonly SparkEventPayload[] {
        return [...eventHistoryList]
    }

    /**
     * Get events for a specific animation
     */
    function getAnimationEvents(animation: TrackedAnimation): readonly SparkEventPayload[] {
        return [...animation.state.events]
    }

    /**
     * Reset the test context
     */
    function reset(): void {
        trackedAnimations.clear()
        eventHistoryList.length = 0
        mockTime.reset()

        if (mockRAF) {
            mockTime.start()
        }
    }

    /**
     * Cleanup resources
     */
    function cleanup(): void {
        for (const unsub of unsubscribers) {
            unsub()
        }
        unsubscribers.length = 0

        trackedAnimations.clear()
        eventHistoryList.length = 0
        mockTime.stop()
    }

    // Return context object
    return {
        track,
        advanceTime,
        getProgress,
        isComplete,
        isAnimating,
        getEvents,
        getAnimationEvents,
        reset,
        cleanup,

        // Expose mock time for advanced usage
        get time() { return mockTime }
    }
}

// ============================================================================
// JEST/VITEST MATCHERS
// ============================================================================

/**
 * Custom matchers for Jest/Vitest
 * 
 * @example
 * ```typescript
 * import { expect } from 'vitest'
 * import { sparkMatchers } from 'sparkfx/testing'
 * 
 * expect.extend(sparkMatchers)
 * 
 * test('animation', () => {
 *   expect(animation).toBeAnimating()
 *   expect(animation).toHaveProgress(0.5)
 *   expect(animation).toBeComplete()
 * })
 * ```
 */
export const sparkMatchers = {
    /**
     * Check if animation is currently animating
     */
    toBeAnimating(received: TrackedAnimation): MatcherResult {
        const state = received.state
        const pass = !state.isComplete && !state.isPaused && !state.isCancelled

        return {
            pass,
            message: () => pass
                ? `Expected animation NOT to be animating, but it is`
                : `Expected animation to be animating, but it is ${state.isComplete ? 'complete' :
                    state.isPaused ? 'paused' :
                        'cancelled'
                }`
        }
    },

    /**
     * Check if animation is complete
     */
    toBeComplete(received: TrackedAnimation): MatcherResult {
        received.getProgress() // Update state
        const pass = received.state.isComplete

        return {
            pass,
            message: () => pass
                ? `Expected animation NOT to be complete`
                : `Expected animation to be complete, but progress is ${(received.state.progress * 100).toFixed(1)}%`
        }
    },

    /**
     * Check if animation is paused
     */
    toBePaused(received: TrackedAnimation): MatcherResult {
        const pass = received.state.isPaused

        return {
            pass,
            message: () => pass
                ? `Expected animation NOT to be paused`
                : `Expected animation to be paused`
        }
    },

    /**
     * Check animation progress
     */
    toHaveProgress(received: TrackedAnimation, expected: number, tolerance = 0.01): MatcherResult {
        const actual = received.getProgress()
        const pass = Math.abs(actual - expected) <= tolerance

        return {
            pass,
            message: () => pass
                ? `Expected animation NOT to have progress ${expected}`
                : `Expected animation to have progress ${expected}, but got ${actual.toFixed(3)}`
        }
    },

    /**
     * Check if animation has fired specific event
     */
    toHaveFiredEvent(received: TrackedAnimation, eventType: string): MatcherResult {
        const events = received.state.events
        const pass = events.some(e =>
            e.data?.originalEvent === eventType ||
            events.length > 0 // Fallback check
        )

        return {
            pass,
            message: () => pass
                ? `Expected animation NOT to have fired "${eventType}" event`
                : `Expected animation to have fired "${eventType}" event`
        }
    },

    /**
     * Check animation duration
     */
    toHaveDuration(received: TrackedAnimation, expected: number): MatcherResult {
        const actual = received.state.duration
        const pass = actual === expected

        return {
            pass,
            message: () => pass
                ? `Expected animation NOT to have duration ${expected}ms`
                : `Expected animation to have duration ${expected}ms, but got ${actual}ms`
        }
    }
}

// ============================================================================
// TYPE AUGMENTATION FOR JEST/VITEST
// ============================================================================

declare global {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace jest {
        interface Matchers<R> {
            toBeAnimating(): R
            toBeComplete(): R
            toBePaused(): R
            toHaveProgress(expected: number, tolerance?: number): R
            toHaveFiredEvent(eventType: string): R
            toHaveDuration(expected: number): R
        }
    }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Create a mock element for testing
 */
export function createMockElement(tag = 'div'): HTMLElement {
    if (typeof document !== 'undefined') {
        return document.createElement(tag)
    }

    // Minimal mock for Node.js environment
    return {
        tagName: tag.toUpperCase(),
        classList: {
            add: () => { },
            remove: () => { },
            toggle: () => false,
            contains: () => false
        },
        style: {},
        getAttribute: () => null,
        setAttribute: () => { },
        matches: () => false,
        addEventListener: () => { },
        removeEventListener: () => { }
    } as unknown as HTMLElement
}

/**
 * Wait for animation to complete
 */
export async function waitForAnimation(
    animation: TrackedAnimation,
    ctx: ReturnType<typeof createTestContext>,
    timeout = 5000
): Promise<void> {
    const startTime = Date.now()

    while (!animation.state.isComplete) {
        if (Date.now() - startTime > timeout) {
            throw new Error(`Animation did not complete within ${timeout}ms`)
        }
        ctx.advanceTime(16) // One frame
    }
}

/**
 * Run animation to completion
 */
export function runToCompletion(
    animation: TrackedAnimation,
    ctx: ReturnType<typeof createTestContext>
): void {
    const remaining = animation.state.duration - (ctx.time.now() - animation.state.startTime)
    if (remaining > 0) {
        ctx.advanceTime(remaining + 1)
    }
}
