// Day 7: axe checks every page you list against WCAG 2.2 A and AA.
// Add each page of your site to PAGES. Both languages: ar is RTL, en is LTR.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  "/",
  "/ar/",
  "/en/",
  "/ar/about/",
  "/en/about/",
  "/ar/contact/",
  "/en/contact/",
  "/ar/booking/",
  "/en/booking/",
  "/ar/project/",
  "/en/project/",
  "/ar/project/bayt-al-qahwa/",
  "/en/project/bayt-al-qahwa/",
];

for (const path of PAGES) {
  test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
    await page.goto(path);
    // Wait out the short reduced-motion hero fade: GSAP clears the inline opacity when it ends.
    await page.waitForFunction(() =>
      [...document.querySelectorAll<HTMLElement>("[style*='opacity']")].every(
        (el) => getComputedStyle(el).opacity === "1",
      ),
    );
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
