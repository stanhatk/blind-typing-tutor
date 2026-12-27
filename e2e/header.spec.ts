import { test, expect } from "@playwright/test";

// Long titles and language names, short ones, and right-to-left languages
const LANGUAGES = ["en", "uk", "de", "el", "pl", "kk", "nl", "fi", "ja", "ar", "he"];
const PHONE_WIDTHS = [320, 360, 390];

const CONTROLS = [
  'a[href="#about"]',
  '[data-testid="report-button"]',
  '[data-testid="support-link"]',
  '[data-testid="interface-language-selector"]',
  '[data-testid="theme-toggle-button"]',
];

test.describe("Header on phones", () => {
  for (const lang of LANGUAGES) {
    test(`fits the screen without sideways scrolling: ${lang}`, async ({ page }) => {
      await page.setViewportSize({ width: PHONE_WIDTHS[0], height: 740 });
      await page.goto(`/${lang}/en/words`);
      const header = page.locator("header").first();
      await expect(header.locator('[data-testid="app-title"]')).toBeVisible();

      for (const width of PHONE_WIDTHS) {
        await page.setViewportSize({ width, height: 740 });

        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(scrollWidth, `page width at ${width}px`).toBeLessThanOrEqual(width);

        // The header is position: fixed, so what sticks out of it does not
        // count towards the page's scrollWidth: check every control itself
        let previousEnd: number | null = null;
        const isRtl = (await page.locator("html").getAttribute("dir")) === "rtl";
        for (const selector of CONTROLS) {
          const control = header.locator(selector);
          await expect(control).toBeVisible();
          await expect(control).toHaveAccessibleName(/\S/);

          const box = (await control.boundingBox())!;
          expect(box.x, `${selector} left edge at ${width}px`).toBeGreaterThanOrEqual(0);
          expect(box.x + box.width, `${selector} right edge at ${width}px`).toBeLessThanOrEqual(width);

          // In reading order, controls must not overlap
          const start: number = isRtl ? width - box.x - box.width : box.x;
          if (previousEnd !== null) {
            expect(start, `${selector} overlaps its neighbour at ${width}px`).toBeGreaterThanOrEqual(previousEnd - 0.5);
          }
          previousEnd = start + box.width;
        }
      }
    });
  }
});
