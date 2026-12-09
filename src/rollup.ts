/**
 * This entry file is for Rollup plugin.
 *
 * @module
 */

import type { RollupPlugin } from 'unplugin'
import { createRollupPlugin } from 'unplugin'
import { unpluginFactory } from './index.js'
import type { UnpluginStylexInstance } from './types.js'

const rollupPlugin: UnpluginStylexInstance<RollupPlugin | RollupPlugin[]> = createRollupPlugin(unpluginFactory)

/**
 * Rollup plugin
 *
 * @example
 *
 * import stylexPlugin from 'unplugin-stylex/rollup'
 *
 * export default {
 *   plugins: [
 *     stylexPlugin(),
 *   ],
 * }
 */
export default rollupPlugin
