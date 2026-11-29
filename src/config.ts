/**
 * Build-time feature flags.
 *
 * `STUDIO_ENABLED` is `false` in the public static build (`pnpm build:pages` → `docs/`),
 * which removes the /studio route, every entry point to the editing backend, and the
 * Studio code itself (Vite replaces the env value at build time, so dead branches are tree-shaken).
 */
export const STUDIO_ENABLED = import.meta.env.VITE_ENABLE_STUDIO !== 'false';
