import { test, expect, type Page } from "@playwright/test";
import { POST } from "../app/api/report/route";

const input = (page: Page) => page.locator('[data-testid="typing-input"]');

// Open a page and wait until the trainer is ready to type in
async function openTrainer(page: Page, path = "/en/en/words") {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await expect(page.locator(".key.key-active").first()).toBeAttached({ timeout: 20000 });
  await expect(input(page)).toBeFocused();
}

const nextChar = async (page: Page) => (await page.locator('[data-testid="text-display"]').textContent())![0];

test.describe("Scrolling and focus", () => {
  test("a click in the article keeps the scroll position", async ({ page }) => {
    await openTrainer(page);
    const heading = page.locator("#about h2").nth(1);
    await heading.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(200);
    await heading.click();
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
  });

  test("the privacy link in the footer opens", async ({ page }) => {
    await openTrainer(page);
    await page.locator('footer a[href="/privacy"]').click();
    await expect(page).toHaveURL(/\/privacy$/, { timeout: 20000 });
  });

  test("typing continues after a mouse click on a setting", async ({ page }) => {
    await openTrainer(page);
    await page.locator('[data-testid="sound-toggle-button"]').click();
    await expect(input(page)).toBeFocused();
    const char = await nextChar(page);
    await page.keyboard.press(char);
    await expect(input(page)).toHaveValue(char);
  });

  test("the first key typed outside the input is not lost", async ({ page }) => {
    await openTrainer(page);
    await input(page).evaluate((element: HTMLInputElement) => element.blur());
    const char = await nextChar(page);
    await page.keyboard.press(char);
    await expect(input(page)).toHaveValue(char);
  });

  test("the first key is also emulated for another layout", async ({ page }) => {
    await openTrainer(page, "/uk/uk/words");
    await input(page).evaluate((element: HTMLInputElement) => element.blur());
    const id = await page.locator(".key.key-active:not([id^=shift]):not(#altgr)").getAttribute("id");
    test.skip(!/^[a-z]$/.test(id!), "Needs a letter key for a simple press");
    await page.keyboard.press(`Key${id!.toUpperCase()}`);
    await expect(input(page)).toHaveValue(await nextChar(page));
  });

  test("Tab leaves the trainer", async ({ page }) => {
    await openTrainer(page);
    await page.keyboard.press("Tab");
    await page.waitForTimeout(200);
    await expect(input(page)).not.toBeFocused();
  });
});

test("shows the screenshot of the current theme", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("darkMode", "false"));
  await openTrainer(page);
  await expect(page.locator('[data-testid="screenshot-light"]')).toBeVisible();
  await expect(page.locator('[data-testid="screenshot-dark"]')).toBeHidden();
  await page.locator('[data-testid="theme-toggle-button"]').click();
  await expect(page.locator('[data-testid="screenshot-dark"]')).toBeVisible();
  await expect(page.locator('[data-testid="screenshot-light"]')).toBeHidden();
});

test("dark theme has no light flash while the page loads", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("darkMode", "true");
    const seen = new Set<string>();
    Object.assign(window, { seenBackgrounds: seen });
    const sample = () => {
      const root = document.querySelector('[data-testid="app-root"]');
      if (root) seen.add(getComputedStyle(root).backgroundColor);
      requestAnimationFrame(sample);
    };
    sample();
  });
  await openTrainer(page);
  await page.waitForTimeout(500); // Longer than the color transition
  const backgrounds = await page.evaluate(() => [
    ...(window as unknown as { seenBackgrounds: Set<string> }).seenBackgrounds,
  ]);
  expect(backgrounds).toHaveLength(1);
});

test.describe("Problem report form", () => {
  test("sends the message with details, without the practiced text", async ({ page }) => {
    let sent: Record<string, string> = {};
    await page.route("**/api/report", async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ json: { ok: true } });
    });
    await openTrainer(page);
    const practiced = await page.locator('[data-testid="text-display"]').textContent();
    await page.locator('[data-testid="report-button"]').click();
    await expect(page.locator('[data-testid="report-send"]')).toBeDisabled();
    const message = page.locator('[data-testid="report-message"]');
    await expect(message).toBeFocused();
    await page.keyboard.type("The f key is wrong");
    await expect(message).toHaveValue("The f key is wrong");
    await expect(input(page)).toHaveValue("");
    await page.locator('[data-testid="report-contact"]').fill("@someone");
    await page.locator('[data-testid="report-send"]').click();
    await expect(page.locator('[data-testid="report-dialog"]').getByRole("status")).toBeVisible();
    expect(sent).toMatchObject({ message: "The f key is wrong", contact: "@someone", page: "/en/en/words" });
    expect(JSON.stringify(sent)).not.toContain(practiced);
  });

  test("keeps the text and offers GitHub when sending fails", async ({ page }) => {
    await page.route("**/api/report", (route) => route.fulfill({ status: 503, json: { ok: false } }));
    await openTrainer(page);
    await page.locator('[data-testid="report-link"]').click();
    await page.locator('[data-testid="report-message"]').fill("Broken");
    await page.locator('[data-testid="report-send"]').click();
    const alert = page.locator('[data-testid="report-dialog"]').getByRole("alert");
    await expect(alert.locator('a[href*="github.com"]')).toBeVisible();
    await expect(page.locator('[data-testid="report-message"]')).toHaveValue("Broken");
    await page.keyboard.press("Escape");
    await expect(page.locator('[data-testid="report-dialog"]')).toHaveCount(0);
  });
});

// The endpoint itself, with Telegram replaced by a stub
test.describe("Report endpoint", () => {
  test.describe.configure({ mode: "serial" });
  const realFetch = globalThis.fetch;
  let telegram: { url: string; body: { chat_id: string; text: string } }[] = [];
  let telegramStatus = 200;

  const report = (body: unknown, headers: Record<string, string> = {}) =>
    POST(
      new Request("https://site.test/api/report", {
        method: "POST",
        headers: { host: "site.test", origin: "https://site.test", "x-forwarded-for": "1.1.1.1", ...headers },
        body: typeof body === "string" ? body : JSON.stringify(body),
      })
    ).then((response) => response.status);

  test.beforeEach(() => {
    telegram = [];
    telegramStatus = 200;
    process.env.TELEGRAM_BOT_TOKEN = "test-token";
    process.env.TELEGRAM_CHAT_ID = "42";
    globalThis.fetch = (async (url: string, init: RequestInit) => {
      telegram.push({ url, body: JSON.parse(init.body as string) });
      return new Response("{}", { status: telegramStatus });
    }) as typeof fetch;
  });
  test.afterEach(() => {
    globalThis.fetch = realFetch;
    delete process.env.TELEGRAM_BOT_TOKEN;
    delete process.env.TELEGRAM_CHAT_ID;
  });

  test("forwards a valid report as plain text", async () => {
    expect(await report({ message: "<b>Hi</b>", contact: "me@example.com" }, { "x-forwarded-for": "2.2.2.2" })).toBe(200);
    expect(telegram).toHaveLength(1);
    expect(telegram[0].body.chat_id).toBe("42");
    expect(telegram[0].body.text).toContain("<b>Hi</b>");
    expect(telegram[0].body.text).toContain("me@example.com");
    expect(telegram[0].body).not.toHaveProperty("parse_mode");
  });

  test("rejects other sites, empty, broken and oversized requests", async () => {
    expect(await report({ message: "x" }, { origin: "https://evil.test" })).toBe(403);
    expect(await report({ message: "   " })).toBe(400);
    expect(await report("not json")).toBe(400);
    expect(await report("null")).toBe(400);
    expect(await report({ message: "x".repeat(20000) })).toBe(413);
    expect(telegram).toHaveLength(0);
  });

  test("cuts long fields, so the text fits a Telegram message", async () => {
    const long = "x".repeat(3000);
    expect(await report({ message: long, browser: long }, { "x-forwarded-for": "3.3.3.3" })).toBe(200);
    expect(telegram[0].body.text.length).toBeLessThan(4096);
  });

  test("drops bots silently and limits reports per address", async () => {
    expect(await report({ message: "spam", website: "http://spam.test" })).toBe(200);
    expect(telegram).toHaveLength(0);
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push(await report({ message: "x" }, { "x-forwarded-for": "4.4.4.4" }));
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
  });

  test("reports failure without Telegram settings or when Telegram fails", async () => {
    telegramStatus = 401;
    expect(await report({ message: "x" }, { "x-forwarded-for": "5.5.5.5" })).toBe(502);
    delete process.env.TELEGRAM_BOT_TOKEN;
    expect(await report({ message: "x" })).toBe(503);
  });
});

test.describe("Daily goal", () => {
  const TEXT = "the quick brown fox jumps";
  const minutes = (page: Page) => page.locator('[data-testid="daily-goal-minutes"]');
  const streak = (page: Page) => page.locator('[data-testid="daily-goal-streak"]');

  async function openWithProgress(page: Page, now: string, progress?: object) {
    await page.clock.install({ time: new Date(now) });
    await page.addInitScript(
      ([text, saved]) => {
        localStorage.setItem("customText", text!);
        if (saved && !localStorage.getItem("practiceProgress")) localStorage.setItem("practiceProgress", saved);
      },
      [TEXT, progress ? JSON.stringify(progress) : null] as const
    );
    await openTrainer(page, "/en/en/custom");
  }
  const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem("practiceProgress")!));

  test("a finished text counts and survives a reload", async ({ page }) => {
    await openWithProgress(page, "2026-12-22T10:00:00");
    await expect(streak(page)).toHaveText("0");
    await page.keyboard.type(TEXT, { delay: 60 });
    await expect(streak(page)).toHaveText("1");
    await expect(page.locator('[data-testid="daily-goal-best"]')).not.toHaveText("–");
    expect((await saved(page)).seconds).toBeGreaterThan(0);
    await page.reload();
    await expect(streak(page)).toHaveText("1");
  });

  test("the streak continues the next day and the minutes start again", async ({ page }) => {
    await openWithProgress(page, "2026-12-22T10:00:00", { day: "2026-12-21", seconds: 700, streak: 4, bestWpm: 30 });
    await expect(streak(page)).toHaveText("4");
    await expect(minutes(page)).toHaveText("0 of 10 min");
    await page.keyboard.type(TEXT, { delay: 60 });
    await expect(streak(page)).toHaveText("5");
  });

  test("a missed day ends the streak", async ({ page }) => {
    await openWithProgress(page, "2026-12-22T10:00:00", { day: "2026-12-20", seconds: 700, streak: 4, bestWpm: 30 });
    await expect(streak(page)).toHaveText("0");
    await expect(page.locator('[data-testid="daily-goal-best"]')).toHaveText("30");
  });

  test("a long break inside a text is not counted as practice", async ({ page }) => {
    await openWithProgress(page, "2026-12-22T10:00:00");
    await page.keyboard.type(TEXT.slice(0, 5));
    await page.clock.fastForward("01:00:00");
    await page.keyboard.type(TEXT.slice(5));
    await expect(streak(page)).toHaveText("1");
    expect((await saved(page)).seconds).toBeLessThanOrEqual(TEXT.length * 5);
  });

  test("the goal is reported once when it is reached", async ({ page }) => {
    await openWithProgress(page, "2026-12-22T10:00:00", { day: "2026-12-22", seconds: 599, streak: 2, bestWpm: 30 });
    const goalEvents = () =>
      page.evaluate(() => (window.dataLayer ?? []).filter((entry) => (entry as IArguments)[1] === "daily_goal_reached").length);
    await page.keyboard.type(TEXT, { delay: 60 });
    await expect(minutes(page)).toHaveText("10 of 10 min");
    expect(await goalEvents()).toBe(1);
    await page.waitForTimeout(600);
    await page.keyboard.type(TEXT, { delay: 60 });
    await expect(input(page)).toHaveValue("");
    expect(await goalEvents()).toBe(1);
  });
});

test.describe("Wordmemo link", () => {
  const flashcards = "https://flashcards.wordmemo.net/app/catalog?utm_source=blind_typing_tutor";
  for (const [lang, href, label] of [
    ["en", flashcards, "Learn words with flashcards"],
    ["uk", flashcards, "Вчіть слова з флешкартками"],
    ["de", flashcards, "Wörter mit Karteikarten lernen"],
    ["zh", flashcards, "用单词卡学习词汇"],
    ["ru", "https://www.wordmemo.net/ru/blind-typing-tutor?utm_source=blind_typing_tutor", "wordmemo.net"],
    ["pl", "https://www.wordmemo.net/en/blind-typing-tutor?utm_source=blind_typing_tutor", "wordmemo.net"],
  ]) {
    test(`${lang} link goes to the right place`, async ({ page }) => {
      await page.goto(`/${lang}/${lang}/words`);
      const link = page.getByTestId("wordmemo-link");
      await expect(link).toHaveText(label);
      expect((await link.getAttribute("href"))?.startsWith(href)).toBe(true);
    });
  }
});

test.describe("English lessons link", () => {
  for (const [path, href] of [
    ["/uk/en/words", /^https:\/\/a2zlanguage\.com\/uk\/\?utm_source=blind_typing_tutor.*#demo$/],
    ["/de/en/words", /^https:\/\/a2zlanguage\.com\/book-demo\/\?utm_source=blind_typing_tutor/],
  ] as const) {
    test(`shown on ${path}, and a click is tracked once`, async ({ page, context }) => {
      await context.route("https://a2zlanguage.com/**", (route) => route.fulfill({ body: "" }));
      await page.goto(path);
      const link = page.getByTestId("english-lessons-link");
      await expect(link).toHaveAttribute("href", href);
      await link.click();
      const clicks = await page.evaluate(
        () => (window.dataLayer ?? []).filter((entry) => (entry as IArguments)[1] === "english_lessons_click").length,
      );
      expect(clicks).toBe(1);
    });
  }

  for (const path of ["/en/en/words", "/uk/uk/words"]) {
    test(`hidden on ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByTestId("wordmemo-link")).toBeVisible();
      await expect(page.getByTestId("english-lessons-link")).toHaveCount(0);
    });
  }
});
