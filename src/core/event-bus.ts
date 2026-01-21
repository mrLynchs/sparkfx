/**
 * SparkFX Event Bus - Animation Event System
 * 
 * Enables communication between animations on different elements.
 * 
 * @example
 * ```typescript
 * import { eventBus } from 'sparkfx'
 * 
 * // Listen to animation events
 * eventBus.on('animation:start', ({ element, effect }) => {
 *   console.log(`${effect} started on`, element)
 * })
 * 
 * // Trigger animations based on other animations
 * eventBus.when('#modal', 'start').trigger('#overlay', 'blur')
 * 
 * // Chain animations
 * eventBus.when('.card', 'complete').trigger('.next-card', 'fadeIn')
 * ```
 * 
 * @version 1.2.1
 */

// ============================================================================
// TYPES
// ============================================================================

/** Animation lifecycle events */
export type AnimationEventType =
    | 'animation:start'
    | 'animation:progress'
    | 'animation:complete'
    | 'animation:cancel'
    | 'animation:pause'
    | 'animation:resume'
    | 'animation:error'

/** Custom event types */
export type CustomEventType = `custom:${string}`

/** All event types */
export type SparkEventType = AnimationEventType | CustomEventType | '*'

/** Event payload structure */
export interface SparkEventPayload {
    /** Target element (if applicable) */
    element?: Element | null
    /** Effect name (if applicable) */
    effect?: string
    /** Animation progress (0-1) */
    progress?: number
    /** Animation ID */
    animationId?: string
    /** Timestamp when event occurred */
    timestamp: number
    /** Additional custom data */
    data?: Record<string, unknown>
}

/** Event handler function type */
export type SparkEventHandler = (payload: SparkEventPayload) => void

/** Subscription options */
export interface SubscriptionOptions {
    /** Only trigger once */
    once?: boolean
    /** Priority (higher = earlier execution) */
    priority?: number
    /** Filter by element selector */
    filter?: string
}

/** Subscription record */
interface Subscription {
    handler: SparkEventHandler
    options: SubscriptionOptions
    id: string
}

// ============================================================================
// SPARK EVENT BUS CLASS
// ============================================================================

/**
 * SparkFX Event Bus Class
 * Singleton pattern with proper encapsulation
 */
class SparkEventBus {
    private readonly subscriptions = new Map<SparkEventType, Set<Subscription>>()
    private readonly triggerRules = new Map<string, { targetSelector: string; effectName: string; options?: Record<string, unknown> }[]>()
    private readonly eventHistory: SparkEventPayload[] = []
    private readonly maxHistorySize = 100

    private subscriptionCounter = 0
    private isEnabledFlag = true
    private isPausedFlag = false

    // ============================================================================
    // UTILITY METHODS
    // ============================================================================

    private generateSubscriptionId(): string {
        return `sub_${++this.subscriptionCounter}_${Date.now().toString(36)}`
    }

    private matchesSelector(element: Element | null | undefined, selector: string): boolean {
        if (!element) return false
        try {
            return element.matches(selector)
        } catch {
            return false
        }
    }

    private getElement(selectorOrElement: string | Element): Element | null {
        if (typeof selectorOrElement === 'string') {
            return typeof document !== 'undefined'
                ? document.querySelector(selectorOrElement)
                : null
        }
        return selectorOrElement
    }

    private recordEvent(event: SparkEventPayload): void {
        this.eventHistory.push(event)
        if (this.eventHistory.length > this.maxHistorySize) {
            this.eventHistory.shift()
        }
    }

    // ============================================================================
    // CORE API
    // ============================================================================

    /**
     * Subscribe to an event
     * @returns Unsubscribe function
     */
    on(
        eventType: SparkEventType,
        handler: SparkEventHandler,
        options: SubscriptionOptions = {}
    ): () => void {
        const subscription: Subscription = {
            handler,
            options,
            id: this.generateSubscriptionId()
        }

        if (!this.subscriptions.has(eventType)) {
            this.subscriptions.set(eventType, new Set())
        }
        this.subscriptions.get(eventType)!.add(subscription)

        // Return unsubscribe function
        return () => {
            const subs = this.subscriptions.get(eventType)
            if (subs) {
                for (const sub of subs) {
                    if (sub.id === subscription.id) {
                        subs.delete(sub)
                        break
                    }
                }
            }
        }
    }

    /**
     * Subscribe to an event (one-time only)
     */
    once(eventType: SparkEventType, handler: SparkEventHandler): () => void {
        return this.on(eventType, handler, { once: true })
    }

    /**
     * Remove all listeners for an event type
     */
    off(eventType: SparkEventType): void {
        this.subscriptions.delete(eventType)
    }

    /**
     * Emit an event
     */
    emit(eventType: SparkEventType, payload: Partial<SparkEventPayload> = {}): void {
        if (!this.isEnabledFlag || this.isPausedFlag) return

        const fullPayload: SparkEventPayload = {
            timestamp: Date.now(),
            ...payload
        }

        this.recordEvent(fullPayload)

        // Get handlers for specific event type
        const specificHandlers = this.subscriptions.get(eventType) ?? new Set()

        // Get handlers for wildcard
        const wildcardHandlers = this.subscriptions.get('*') ?? new Set()

        // Combine and sort by priority
        const allHandlers = [...specificHandlers, ...wildcardHandlers]
            .sort((a, b) => (b.options.priority ?? 0) - (a.options.priority ?? 0))

        // Execute handlers
        const toRemove: { event: SparkEventType; sub: Subscription }[] = []

        for (const subscription of allHandlers) {
            // Check filter
            if (subscription.options.filter) {
                if (!this.matchesSelector(fullPayload.element, subscription.options.filter)) {
                    continue
                }
            }

            try {
                subscription.handler(fullPayload)
            } catch (error) {
                console.error('[SparkFX EventBus] Handler error:', error)
                this.emit('animation:error', {
                    data: { error, originalEvent: eventType }
                })
            }

            // Mark for removal if once
            if (subscription.options.once) {
                toRemove.push({ event: eventType, sub: subscription })
            }
        }

        // Remove one-time handlers
        for (const { event, sub } of toRemove) {
            const subs = this.subscriptions.get(event)
            if (subs) subs.delete(sub)
            const wildcards = this.subscriptions.get('*')
            if (wildcards) wildcards.delete(sub)
        }
    }

    /**
     * Create a trigger rule: when element animates, trigger another animation
     * 
     * @example
     * ```typescript
     * eventBus.when('#modal', 'start').trigger('#overlay', 'blur')
     * eventBus.when('.card', 'complete').trigger('.next-card', 'fadeIn')
     * ```
     */
    when(
        sourceSelector: string,
        eventSuffix: 'start' | 'complete' | 'pause' | 'resume' = 'complete'
    ) {
        const eventType: AnimationEventType = `animation:${eventSuffix}`
        const self = this

        return {
            trigger(
                targetSelector: string,
                effectName: string,
                options?: Record<string, unknown>
            ) {
                // Set up listener for source element
                const unsubscribe = self.on(eventType, (payload) => {
                    if (self.matchesSelector(payload.element, sourceSelector)) {
                        const target = self.getElement(targetSelector)
                        if (target) {
                            self.emit('animation:start', {
                                element: target,
                                effect: effectName,
                                data: {
                                    triggeredBy: payload,
                                    options,
                                    source: sourceSelector,
                                    target: targetSelector
                                }
                            })
                        }
                    }
                })

                // Return chainable object
                return {
                    and(nextTarget: string, nextEffect: string, nextOptions?: Record<string, unknown>) {
                        return self.when(sourceSelector, eventSuffix).trigger(nextTarget, nextEffect, nextOptions)
                    },
                    unsubscribe
                }
            }
        }
    }

    /**
     * Clear all listeners and rules
     */
    clear(): void {
        this.subscriptions.clear()
        this.triggerRules.clear()
        this.eventHistory.length = 0
    }

    // ============================================================================
    // CONTROL API
    // ============================================================================

    /** Enable the event bus */
    enable(): void {
        this.isEnabledFlag = true
    }

    /** Disable the event bus (events will be ignored) */
    disable(): void {
        this.isEnabledFlag = false
    }

    /** Pause event processing */
    pause(): void {
        this.isPausedFlag = true
    }

    /** Resume event processing */
    resume(): void {
        this.isPausedFlag = false
    }

    // ============================================================================
    // INSPECTION API
    // ============================================================================

    /** Get event history */
    getHistory(): readonly SparkEventPayload[] {
        return [...this.eventHistory]
    }

    /** Get subscription count */
    getSubscriptionCount(eventType?: SparkEventType): number {
        if (eventType) {
            return this.subscriptions.get(eventType)?.size ?? 0
        }
        let total = 0
        for (const subs of this.subscriptions.values()) {
            total += subs.size
        }
        return total
    }

    /** Check if event bus is enabled */
    get enabled(): boolean {
        return this.isEnabledFlag
    }

    /** Check if event bus is paused */
    get paused(): boolean {
        return this.isPausedFlag
    }
}

// ============================================================================
// SINGLETON EXPORT
// ============================================================================

/** Global event bus instance */
export const eventBus = new SparkEventBus()

/** Export class for testing purposes */
export { SparkEventBus }

// ============================================================================
// CONVENIENCE FUNCTIONS
// ============================================================================

/** Shorthand for eventBus.on */
export const on = eventBus.on.bind(eventBus)

/** Shorthand for eventBus.once */
export const once = eventBus.once.bind(eventBus)

/** Shorthand for eventBus.emit */
export const emit = eventBus.emit.bind(eventBus)

/** Shorthand for eventBus.when */
export const when = eventBus.when.bind(eventBus)
