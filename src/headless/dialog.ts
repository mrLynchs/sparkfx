/**
 * useSparkDialog - Headless UI Dialog integration
 * 
 * @example
 * import { Dialog } from '@headlessui/react'
 * import { useSparkDialog } from 'sparkfx/headless'
 * 
 * const dialog = useSparkDialog('scale')
 * 
 * <Dialog open={isOpen} onClose={setIsOpen}>
 *   <Dialog.Panel {...dialog.panel}>
 *     Content
 *   </Dialog.Panel>
 * </Dialog>
 */

export type SparkDialogType = 'scale' | 'slide-up' | 'zoom' | 'fade'

export interface SparkDialogConfig {
    /** Animation type */
    type?: SparkDialogType
    /** Overlay blur amount */
    overlayBlur?: boolean
}

interface DialogProps {
    overlay: {
        className: string
    }
    panel: {
        className: string
    }
    transition: {
        enter: string
        enterFrom: string
        enterTo: string
        leave: string
        leaveFrom: string
        leaveTo: string
    }
}

const dialogStyles: Record<SparkDialogType, DialogProps> = {
    scale: {
        overlay: {
            className: 'fixed inset-0 bg-black/50 backdrop-blur-sm',
        },
        panel: {
            className: 'relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all',
        },
        transition: {
            enter: 'ease-out duration-300',
            enterFrom: 'opacity-0 scale-95',
            enterTo: 'opacity-100 scale-100',
            leave: 'ease-in duration-200',
            leaveFrom: 'opacity-100 scale-100',
            leaveTo: 'opacity-0 scale-95',
        },
    },
    'slide-up': {
        overlay: {
            className: 'fixed inset-0 bg-black/50',
        },
        panel: {
            className: 'relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all',
        },
        transition: {
            enter: 'ease-out duration-300',
            enterFrom: 'opacity-0 translate-y-8',
            enterTo: 'opacity-100 translate-y-0',
            leave: 'ease-in duration-200',
            leaveFrom: 'opacity-100 translate-y-0',
            leaveTo: 'opacity-0 translate-y-8',
        },
    },
    zoom: {
        overlay: {
            className: 'fixed inset-0 bg-black/60 backdrop-blur-md',
        },
        panel: {
            className: 'relative transform overflow-hidden rounded-xl bg-white shadow-2xl transition-all',
        },
        transition: {
            enter: 'ease-out duration-400',
            enterFrom: 'opacity-0 scale-50',
            enterTo: 'opacity-100 scale-100',
            leave: 'ease-in duration-200',
            leaveFrom: 'opacity-100 scale-100',
            leaveTo: 'opacity-0 scale-75',
        },
    },
    fade: {
        overlay: {
            className: 'fixed inset-0 bg-black/40',
        },
        panel: {
            className: 'relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all',
        },
        transition: {
            enter: 'ease-out duration-300',
            enterFrom: 'opacity-0',
            enterTo: 'opacity-100',
            leave: 'ease-in duration-200',
            leaveFrom: 'opacity-100',
            leaveTo: 'opacity-0',
        },
    },
}

export function useSparkDialog(type: SparkDialogType = 'scale', config?: SparkDialogConfig): DialogProps {
    const base = dialogStyles[type]

    if (config?.overlayBlur && !base.overlay.className.includes('backdrop-blur')) {
        return {
            ...base,
            overlay: {
                className: base.overlay.className + ' backdrop-blur-sm',
            },
        }
    }

    return base
}
