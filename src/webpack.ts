/**
 * This entry file is for Webpack plugin.
 *
 * @module
 */

import type { WebpackPluginInstance } from 'unplugin'
import { createWebpackPlugin } from 'unplugin'
import { unpluginFactory } from './index.js'
import type { UnpluginStylexInstance } from './types.js'

const webpackPlugin: UnpluginStylexInstance<WebpackPluginInstance> = createWebpackPlugin(unpluginFactory)

/**
 * Webpack plugin
 *
 * @example
 *
 * import stylexPlugin from 'unplugin-stylex/webpack'
 *
 * module.exports = {
 *   plugins: [
 *     stylexPlugin(),
 *   ],
 * }
 */
export default webpackPlugin
