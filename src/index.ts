/**
 * This entry file is for main unplugin.
 *
 *
 * @module
 */

import * as path from 'node:path'

import type { UnpluginFactory, UnpluginInstance } from 'unplugin'
import { createUnplugin } from 'unplugin'
import type { BuildOptions, ResolvedConfig } from 'vite'

import { buildStylexRules } from './core/build.js'
import { getOptions } from './core/options.js'
import { transformers } from './core/transformers/index.js'
import type { UnpluginStylexOptions } from './types.js'
import {
  getStylexAssetFileName,
  getStylexPublicPath,
  normalizePath,
  PLUGIN_NAME,
  STORE_KEY,
  stylexRulesStore,
} from './utils/index.js'

/**
 * The main unplugin factory.
 */
export const unpluginFactory: UnpluginFactory<UnpluginStylexOptions | undefined> = (rawOptions, meta) => {
  const options = getOptions({ ...(rawOptions || {}), framework: meta.framework })
  const stylexFilename = options.stylex.filename ?? 'stylex.css'
  const stylexImports = options.stylex.stylexImports ?? ['@stylexjs/stylex']
  const useCSSLayers = options.stylex.useCSSLayers ?? false

  if (!stylexRulesStore.has(STORE_KEY)) {
    stylexRulesStore.set(STORE_KEY, {})
  }

  const stylexRules = stylexRulesStore.get(STORE_KEY) ?? {}
  let viteConfig: { build: BuildOptions | undefined; base: string | undefined } | null = null

  return {
    name: PLUGIN_NAME,

    transformInclude(id) {
      const validExts = options.validExts
      const extname = path.extname(id)
      // for handle vite
      const questionMarkIndex = extname.indexOf('?')
      const validExtName = questionMarkIndex > -1 ? extname.slice(0, questionMarkIndex) : extname
      return validExts instanceof RegExp ? validExts.test(validExtName) : validExts.includes(validExtName)
    },

    async transform(code, id) {
      const file = id.split('?')[0]
      const normalizedFile = normalizePath(file)
      const normalizedId = normalizePath(id)
      const extname = path.extname(file).slice(1)

      if (!stylexImports.some((importName) => code.includes(importName))) {
        return
      }

      const context = {
        id: file,
        inputCode: code,
        pluginContext: this,
        options,
      }

      try {
        const transformer = transformers[extname] ?? transformers.default
        const result = await transformer(context)
        const transformedRules =
          result.stylexRules?.[file] ??
          result.stylexRules?.[normalizedFile] ??
          result.stylexRules?.[id] ??
          result.stylexRules?.[normalizedId]

        if (transformedRules) {
          stylexRules[normalizedFile] = transformedRules
        }

        return result
      } catch (error) {
        console.error('transform::error::', error)
        this.error(error instanceof Error ? error.message : String(error))
      }
    },

    buildEnd() {
      const fileName = stylexFilename
      const collectedCSS = buildStylexRules(stylexRules, useCSSLayers)

      if (!collectedCSS) return

      this.emitFile({
        fileName,
        source: collectedCSS,
        type: 'asset',
      })
    },

    vite: {
      configResolved(config: ResolvedConfig) {
        viteConfig = {
          build: config.build,
          base: config.base,
        }
      },

      resolveId(id: string) {
        if (id === 'virtual:stylex-css-url') return '\0virtual:stylex-css-url'
      },

      load(id: string) {
        if (id !== '\0virtual:stylex-css-url') return
        const fileName = getStylexAssetFileName(stylexFilename, viteConfig?.build?.assetsDir ?? 'assets')
        return `export default ${JSON.stringify(getStylexPublicPath(viteConfig?.base, fileName))}`
      },

      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (!req.url) {
            next()
            return
          }

          const fileName = getStylexAssetFileName(stylexFilename, viteConfig?.build?.assetsDir ?? 'assets')
          const cssPath = getStylexPublicPath(viteConfig?.base, fileName)
          const basePath = (viteConfig?.base ?? '/').replace(/\/+$/, '') || '/'
          const filename = stylexFilename

          // Check if the request is for the CSS file
          // Match various path formats: /assets/stylex.css, /stylex.css, assets/stylex.css
          const normalizedUrl = req.url.split('?')[0] // Remove query params
          const isCSSRequest =
            normalizedUrl === cssPath ||
            normalizedUrl === `${basePath}/${filename}` ||
            normalizedUrl === `/${filename}` ||
            normalizedUrl.endsWith(`/${filename}`) ||
            normalizedUrl === filename

          if (isCSSRequest) {
            const collectedCSS = buildStylexRules(stylexRules, useCSSLayers)

            res.setHeader('Content-Type', 'text/css')
            res.setHeader('Cache-Control', 'no-cache')
            res.end(collectedCSS || '')

            return
          }

          next()
        })
      },

      buildEnd() {
        const fileName = getStylexAssetFileName(stylexFilename, viteConfig?.build?.assetsDir ?? 'assets')
        const collectedCSS = buildStylexRules(stylexRules, useCSSLayers)

        if (!collectedCSS) return

        this.emitFile({
          fileName,
          source: collectedCSS,
          type: 'asset',
        })
      },

      transformIndexHtml(html, ctx) {
        const fileName = getStylexAssetFileName(stylexFilename, viteConfig?.build?.assetsDir ?? 'assets')
        const css = ctx.bundle?.[fileName]

        if (!css) {
          return html
        }

        const publicPath = getStylexPublicPath(viteConfig?.base, fileName)

        return [
          {
            tag: 'link',
            attrs: {
              rel: 'stylesheet',
              href: publicPath,
            },
            injectTo: 'head',
          },
        ]
      },
    },
  }
}

export const unplugin: UnpluginInstance<UnpluginStylexOptions | undefined, boolean> = createUnplugin(unpluginFactory)

export * from './types.js'

export default unplugin
