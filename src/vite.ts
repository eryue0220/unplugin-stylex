/**
 * This entry file is for Vite plugin.
 *
 * @module
 */

import type { VitePlugin } from 'unplugin'
import { createVitePlugin } from 'unplugin'
import { unpluginFactory } from './index.js'
import type { UnpluginStylexInstance } from './types.js'

const vitePlugin: UnpluginStylexInstance<VitePlugin | VitePlugin[]> = createVitePlugin(unpluginFactory)

/**
 * Vite example
 *
 * @example
 *
 * import { defineConfig } from 'vite'
 * import stylexPlugin from 'unplugin-stylex/vite'
 *
 * export default defineConfig({
 *   plugins: [
 *     stylexPlugin(),
 *   ],
 * })
 */
export default vitePlugin
