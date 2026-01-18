import { defineConfig } from 'tsup'

export default defineConfig({
    entry: {
        index: 'src/index.ts',
        react: 'src/adapters/react.ts',
        vue: 'src/adapters/vue.ts',
        svelte: 'src/adapters/svelte.ts',
        next: 'src/adapters/next.ts',
    },
    format: ['cjs', 'esm'],
    dts: true, // Re-enabled after lint fixes
    splitting: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
    minify: true,
    external: ['react', 'vue', 'svelte'],
    esbuildOptions(options) {
        options.banner = {
            js: '/* sparkfx - Premium micro-interactions */',
        }
    },
})
