// Types for the Worker's env without Cloudflare's full runtime types,
// which clash with the browser DOM types the page scripts use.
// The Env interface comes from worker-configuration.d.ts (npm run generate-types).
declare module 'cloudflare:workers' {
  export const env: Env;
}
