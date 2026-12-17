---
'unplugin-stylex': patch
---

Ship CommonJS type declarations (`.d.cts`) for the `require` export conditions, so CommonJS consumers using `moduleResolution: node16` / `nodenext` no longer get ESM types for the CJS build.
