import { defineConfig } from 'tsup'

export default defineConfig({
    entry: {
        index: 'src/index.ts',
        react: 'src/adapters/react.ts',
        vue: 'src/adapters/vue.ts',
        svelte: 'src/adapters/svelte.ts',
        next: 'src/adapters/next.ts',
        tailwind: 'src/tailwind/index.ts',
        shadcn: 'src/shadcn/index.ts',
        headless: 'src/headless/index.ts',
    },
    format: ['cjs', 'esm'],
    dts: true,
    splitting: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
    minify: true,
    external: ['react', 'vue', 'svelte', 'tailwindcss', '@headlessui/react'],
    esbuildOptions(options) {
        options.banner = {
            js: '/* sparkfx - Micro-interactions for modern web apps */',
        }
    },
})
