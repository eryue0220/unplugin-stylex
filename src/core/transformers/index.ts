import type { UnpluginStylexTransformer } from '../../types.js'
import { astro } from './astro.js'
import { defaultTransformer } from './default.js'
import { svelte } from './svelte.js'

export const transformers: Record<string, UnpluginStylexTransformer> = {
  astro,
  svelte,
  default: defaultTransformer,
} as const
