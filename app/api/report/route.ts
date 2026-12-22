/**
 * Receives a problem report and forwards it to the author's Telegram chat.
 * Needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID; without them it answers 503
 * and the form offers GitHub instead.
 */
const MAX_BODY = 10_000;
const LIMITS = { message: 2000, contact: 200, page: 200, layout: 50, theme: 20, browser: 300 } as const;

// Per server instance only: slows down casual abuse, not a real quota
const MAX_REPORTS = 5;
const WINDOW_MS = 60 * 60 * 1000;
const recentReports = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of recentReports) {
    if (now - times[times.length - 1] > WINDOW_MS) recentReports.delete(key);
  }
  const times = (recentReports.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_REPORTS) return true;
  recentReports.set(ip, [...times, now]);
  return false;
}

function isSameOrigin(request: Request): boolean {
  try {
    return new URL(request.headers.get("origin") ?? "").host === request.headers.get("host");
  } catch {
    return false;
  }
}

const answer = (status: number) => Response.json({ ok: status === 200 }, { status });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return answer(403);

  const body = await request.text();
  if (body.length > MAX_BODY) return answer(413);
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(body);
  } catch {
    return answer(400);
  }
  if (typeof data !== "object" || data === null) return answer(400);

  // Hidden field that only bots fill in; pretend it worked
  if (data.website) return answer(200);

  const field = (name: keyof typeof LIMITS) =>
    typeof data[name] === "string" ? data[name].trim().slice(0, LIMITS[name]) : "";
  const message = field("message");
  if (!message) return answer(400);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return answer(503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return answer(429);

  const text = [
    "Blind Typing Tutor report",
    "",
    message,
    "",
    `Contact: ${field("contact") || "-"}`,
    `Page: ${field("page")}`,
    `Layout: ${field("layout")}`,
    `Theme: ${field("theme")}`,
    `Browser: ${field("browser")}`,
  ].join("\n");

  try {
    // No parse_mode: the report is shown as plain text, never as markup
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return answer(200);
    console.error("Telegram rejected a report:", response.status);
  } catch (error) {
    // Only the error name: the message could contain the URL with the token
    console.error("Could not reach Telegram:", error instanceof Error ? error.name : "unknown error");
  }
  return answer(502);
}
