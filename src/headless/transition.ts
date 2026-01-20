/**
 * useSparkTransition - Headless UI Transition integration
 * 
 * @example
 * import { Transition } from '@headlessui/react'
 * import { useSparkTransition } from 'sparkfx/headless'
 * 
 * const transition = useSparkTransition('fade')
 * 
 * <Transition show={isOpen} {...transition}>
 *   <div>Content</div>
 * </Transition>
 */

export type SparkTransitionType =
    | 'fade'
    | 'scale'
    | 'slide-up'
    | 'slide-down'
    | 'slide-left'
    | 'slide-right'
    | 'zoom'
    | 'flip'
    | 'bounce'

export interface SparkTransitionConfig {
    /** Duration in milliseconds */
    duration?: number
    /** Easing function */
    easing?: string
}

interface TransitionProps {
    enter: string
    enterFrom: string
    enterTo: string
    leave: string
    leaveFrom: string
    leaveTo: string
}

const transitions: Record<SparkTransitionType, TransitionProps> = {
    fade: {
        enter: 'transition-opacity duration-300 ease-out',
        enterFrom: 'opacity-0',
        enterTo: 'opacity-100',
        leave: 'transition-opacity duration-200 ease-in',
        leaveFrom: 'opacity-100',
        leaveTo: 'opacity-0',
    },
    scale: {
        enter: 'transition-all duration-300 ease-out',
        enterFrom: 'opacity-0 scale-95',
        enterTo: 'opacity-100 scale-100',
        leave: 'transition-all duration-200 ease-in',
        leaveFrom: 'opacity-100 scale-100',
        leaveTo: 'opacity-0 scale-95',
    },
    'slide-up': {
        enter: 'transition-all duration-300 ease-out',
        enterFrom: 'opacity-0 translate-y-4',
        enterTo: 'opacity-100 translate-y-0',
        leave: 'transition-all duration-200 ease-in',
        leaveFrom: 'opacity-100 translate-y-0',
        leaveTo: 'opacity-0 translate-y-4',
    },
    'slide-down': {
        enter: 'transition-all duration-300 ease-out',
        enterFrom: 'opacity-0 -translate-y-4',
        enterTo: 'opacity-100 translate-y-0',
        leave: 'transition-all duration-200 ease-in',
        leaveFrom: 'opacity-100 translate-y-0',
        leaveTo: 'opacity-0 -translate-y-4',
    },
    'slide-left': {
        enter: 'transition-all duration-300 ease-out',
        enterFrom: 'opacity-0 translate-x-4',
        enterTo: 'opacity-100 translate-x-0',
        leave: 'transition-all duration-200 ease-in',
        leaveFrom: 'opacity-100 translate-x-0',
        leaveTo: 'opacity-0 translate-x-4',
    },
    'slide-right': {
        enter: 'transition-all duration-300 ease-out',
        enterFrom: 'opacity-0 -translate-x-4',
        enterTo: 'opacity-100 translate-x-0',
        leave: 'transition-all duration-200 ease-in',
        leaveFrom: 'opacity-100 translate-x-0',
        leaveTo: 'opacity-0 -translate-x-4',
    },
    zoom: {
        enter: 'transition-all duration-300 ease-out',
        enterFrom: 'opacity-0 scale-50',
        enterTo: 'opacity-100 scale-100',
        leave: 'transition-all duration-200 ease-in',
        leaveFrom: 'opacity-100 scale-100',
        leaveTo: 'opacity-0 scale-50',
    },
    flip: {
        enter: 'transition-all duration-500 ease-out',
        enterFrom: 'opacity-0 rotate-x-90',
        enterTo: 'opacity-100 rotate-x-0',
        leave: 'transition-all duration-300 ease-in',
        leaveFrom: 'opacity-100 rotate-x-0',
        leaveTo: 'opacity-0 rotate-x-90',
    },
    bounce: {
        enter: 'transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]',
        enterFrom: 'opacity-0 scale-50',
        enterTo: 'opacity-100 scale-100',
        leave: 'transition-all duration-200 ease-in',
        leaveFrom: 'opacity-100 scale-100',
        leaveTo: 'opacity-0 scale-75',
    },
}

export function useSparkTransition(
    type: SparkTransitionType,
    config?: SparkTransitionConfig
): TransitionProps {
    const base = transitions[type]

    if (config?.duration) {
        const durationClass = `duration-[${config.duration}ms]`
        return {
            enter: base.enter.replace(/duration-\d+/, durationClass),
            enterFrom: base.enterFrom,
            enterTo: base.enterTo,
            leave: base.leave.replace(/duration-\d+/, durationClass),
            leaveFrom: base.leaveFrom,
            leaveTo: base.leaveTo,
        }
    }

    return base
}
