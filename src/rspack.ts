/**
 * This entry file is for Rspack plugin.
 *
 * @module
 */

import type { RspackPluginInstance } from 'unplugin'
import { createRspackPlugin } from 'unplugin'
import { unpluginFactory } from './index.js'
import type { UnpluginStylexInstance } from './types.js'

type RspackPluginType = UnpluginStylexInstance<RspackPluginInstance>

const rspackPlugin: RspackPluginType = createRspackPlugin(unpluginFactory)

/**
 * Rsapck plugin
 *
 * @example
 *
 * import stylexPlugin from 'unplugin-stylex/rspack'
 *
 * module.exports = {
 *   plugins: [
 *     stylexPlugin(),
 *   ],
 * }
 */
export default rspackPlugin
