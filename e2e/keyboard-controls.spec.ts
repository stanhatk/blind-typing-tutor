import { test, expect } from "@playwright/test";

const WIDTHS = [320, 360, 390, 600, 767, 768, 1024, 1280];

test.describe("Keyboard controls", () => {
  for (const path of ["/uk/en/words", "/en/en/words", "/de/de/words", "/ar/ar/words", "/zh/zh/words", "/kk/kk/words"]) {
    test(`icon buttons do not cover the layout menu: ${path}`, async ({ page }) => {
      await page.goto(path);
      const menu = page.getByTestId("keyboard-layout-selector");
      const icons = page.getByTestId("keyboard-controls");
      await expect(icons.getByRole("button")).toHaveCount(5);

      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 800 });
        const menuBox = (await menu.boundingBox())!;
        const iconsBox = (await icons.boundingBox())!;
        expect(iconsBox.x, `left edge at ${width}px`).toBeGreaterThanOrEqual(0);
        expect(iconsBox.x + iconsBox.width, `right edge at ${width}px`).toBeLessThanOrEqual(width);
        const apart =
          iconsBox.y >= menuBox.y + menuBox.height ||
          iconsBox.x >= menuBox.x + menuBox.width ||
          iconsBox.x + iconsBox.width <= menuBox.x;
        expect(apart, `icons and menu overlap at ${width}px`).toBe(true);
      }
    });
  }

  test("the keyboard can be hidden and shown again on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/en/en/words");
    const menu = page.getByTestId("keyboard-layout-selector");
    await expect(menu).toBeVisible();
    await page.getByTestId("keyboard-toggle-button").click();
    await expect(menu).toHaveCount(0);
    await page.getByTestId("keyboard-toggle-button").click();
    await expect(menu).toBeVisible();
  });
});
