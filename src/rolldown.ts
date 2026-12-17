/**
 * This entry file is for rolldown plugin.
 *
 * @module
 */

import type { RolldownPlugin } from 'unplugin'
import { createRolldownPlugin } from 'unplugin'
import { unpluginFactory } from './index.js'
import type { UnpluginStylexInstance } from './types.js'

// Todo(eryue0220): upgrade ts declaration
const rolldownPlugin: UnpluginStylexInstance<RolldownPlugin | RolldownPlugin[]> = createRolldownPlugin(unpluginFactory)

/**
 * @experimental
 *
 * Rolldown plugin
 *
 * @example
 *
 * import { build } from 'esbuild'
 * import stylexPlugin from 'unplugin-stylex/rolldown'
 *
 * export default {
 *   plugins: [
 *     stylexPlugin(),
 *   ],
 * }
 */
export default rolldownPlugin
