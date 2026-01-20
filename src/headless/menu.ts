/**
 * useSparkMenu - Headless UI Menu integration
 * 
 * @example
 * import { Menu } from '@headlessui/react'
 * import { useSparkMenu } from 'sparkfx/headless'
 * 
 * const menu = useSparkMenu('slide')
 * 
 * <Menu>
 *   <Menu.Button>Options</Menu.Button>
 *   <Menu.Items {...menu.items}>
 *     <Menu.Item {...menu.item}>Profile</Menu.Item>
 *   </Menu.Items>
 * </Menu>
 */

export type SparkMenuType = 'slide' | 'scale' | 'fade' | 'flip'

export interface SparkMenuConfig {
    /** Direction for slide animation */
    direction?: 'up' | 'down' | 'left' | 'right'
}

interface MenuProps {
    items: {
        className: string
        transition: {
            enter: string
            enterFrom: string
            enterTo: string
            leave: string
            leaveFrom: string
            leaveTo: string
        }
    }
    item: {
        className: string
        activeClassName: string
    }
}

const menuStyles: Record<SparkMenuType, MenuProps> = {
    slide: {
        items: {
            className: 'absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none',
            transition: {
                enter: 'transition ease-out duration-200',
                enterFrom: 'transform opacity-0 -translate-y-2',
                enterTo: 'transform opacity-100 translate-y-0',
                leave: 'transition ease-in duration-150',
                leaveFrom: 'transform opacity-100 translate-y-0',
                leaveTo: 'transform opacity-0 -translate-y-2',
            },
        },
        item: {
            className: 'block px-4 py-2 text-sm text-gray-700 transition-colors',
            activeClassName: 'bg-gray-100 text-gray-900',
        },
    },
    scale: {
        items: {
            className: 'absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none',
            transition: {
                enter: 'transition ease-out duration-200',
                enterFrom: 'transform opacity-0 scale-95',
                enterTo: 'transform opacity-100 scale-100',
                leave: 'transition ease-in duration-150',
                leaveFrom: 'transform opacity-100 scale-100',
                leaveTo: 'transform opacity-0 scale-95',
            },
        },
        item: {
            className: 'block px-4 py-2 text-sm text-gray-700 transition-all',
            activeClassName: 'bg-gray-100 text-gray-900 pl-6',
        },
    },
    fade: {
        items: {
            className: 'absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none',
            transition: {
                enter: 'transition ease-out duration-150',
                enterFrom: 'opacity-0',
                enterTo: 'opacity-100',
                leave: 'transition ease-in duration-100',
                leaveFrom: 'opacity-100',
                leaveTo: 'opacity-0',
            },
        },
        item: {
            className: 'block px-4 py-2 text-sm text-gray-700',
            activeClassName: 'bg-gray-100 text-gray-900',
        },
    },
    flip: {
        items: {
            className: 'absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none [perspective:1000px]',
            transition: {
                enter: 'transition ease-out duration-300',
                enterFrom: 'opacity-0 [transform:rotateX(-15deg)]',
                enterTo: 'opacity-100 [transform:rotateX(0deg)]',
                leave: 'transition ease-in duration-200',
                leaveFrom: 'opacity-100 [transform:rotateX(0deg)]',
                leaveTo: 'opacity-0 [transform:rotateX(-15deg)]',
            },
        },
        item: {
            className: 'block px-4 py-2 text-sm text-gray-700 transition-transform',
            activeClassName: 'bg-gray-100 text-gray-900 translate-x-1',
        },
    },
}

export function useSparkMenu(type: SparkMenuType = 'slide', config?: SparkMenuConfig): MenuProps {
    return menuStyles[type]
}
