/**
 * This entry file is for esbuild plugin. Requires esbuild >= 0.15
 *
 * @module
 */

import type { EsbuildPlugin } from 'unplugin'
import { createEsbuildPlugin } from 'unplugin'
import { unpluginFactory } from './index.js'
import type { UnpluginStylexInstance } from './types.js'

const esbuildPlugin: UnpluginStylexInstance<EsbuildPlugin | EsbuildPlugin[]> = createEsbuildPlugin(unpluginFactory)

/**
 * Esbuild plugin
 *
 * @example
 *
 * import { build } from 'esbuild'
 * import stylexPlugin from 'unplugin-stylex/esbuild'
 *
 * export default {
 *   plugins: [
 *     stylexPlugin(),
 *   ],
 * }
 */
export default esbuildPlugin
