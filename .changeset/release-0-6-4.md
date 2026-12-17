---
"unplugin-stylex": patch
---

Release v0.6.4:

- Add explicit `.js` extensions to relative imports and ship CommonJS type declarations (`.d.cts`) for `require` export conditions so published types resolve cleanly under `moduleResolution: node16` / `nodenext` (#543, #544).
- Add `virtual:stylex-css-url` virtual module support in the Vite plugin, switch to `configResolved`, fix `dev` option / `NODE_ENV` detection, and add TanStack Router / Start examples (#530).
- Update core dependencies (`@babel/core` v8, `@stylexjs/babel-plugin` `^0.19.2`, `unplugin` `^3.8.0`, `@rollup/pluginutils` `^5.6.1`) and workspace dependencies (#545).
