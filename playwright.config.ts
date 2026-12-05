// Day 7: Playwright for an Astro portfolio.
// Local: `npm run preview` builds the site and serves it with wrangler dev on port 4321.
// Through a tunnel: BASE_URL=https://<random-words>.trycloudflare.com npx playwright test
import { defineConfig } from "@playwright/test";

const live = process.env.BASE_URL;

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: live ?? "http://localhost:4321",
    viewport: { width: 390, height: 844 }, // a phone first
    // The site honours prefers-reduced-motion: no scroll reveals, only a short hero fade.
    // axe then checks the page at rest, not text caught halfway through an animation.
    reducedMotion: "reduce",
  },
  webServer: live
    ? undefined
    : {
        // preview already runs the build; --port keeps wrangler on Astro's usual 4321
        command: "npm run preview -- --port 4321",
        url: "http://localhost:4321",
        reuseExistingServer: true,
        timeout: 180_000, // astro check + build + wrangler startup
      },
});
