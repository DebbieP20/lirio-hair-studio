import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** The next date (YYYY-MM-DD) that falls on the given weekday (0 = Sunday … 6 = Saturday). */
function next(weekday: number) {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (d.getDay() !== weekday) d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

test("English page: headline, services with prices, and the concept note", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hair that feels like you.");
  await expect(page.getByRole("heading", { name: "Services & prices" })).toBeVisible();
  await expect(page.getByText("Balayage").first()).toBeVisible();
  await expect(page.getByText("Lirio Hair Studio is not a real business")).toBeVisible();
});

test("Spanish page and the language switch", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Español/ }).click();
  await expect(page).toHaveURL("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Un cabello que se siente como tú.");
  await expect(page.getByText("Lirio Hair Studio no es un negocio real")).toBeVisible();
});

test("the demo booking form explains it's a demo, checks the choices, and sends nothing", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (r) => r.method() !== "GET" && requests.push(r.url()));

  await page.goto("/#book");
  await expect(page.getByText("Demo: this is a concept website")).toBeVisible();
  await page.getByRole("button", { name: "Book appointment" }).click();
  await expect(page.getByText("Please choose a service.")).toBeVisible();
  await expect(page.getByText("Please choose a time.")).toBeVisible();

  await page.getByLabel("Service", { exact: true }).selectOption("balayage");
  await page.getByLabel("Day").fill(next(1)); // a Monday
  await page.getByText("10:00 AM", { exact: true }).click();
  await page.getByRole("button", { name: "Book appointment" }).click();
  await expect(page.getByText("We're closed on Mondays.")).toBeVisible();

  await page.getByLabel("Day").fill(next(3)); // a Wednesday
  await page.getByRole("button", { name: "Book appointment" }).click();
  await expect(page.getByRole("heading", { name: "This is where your booking would be confirmed" })).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Balayage");
  await expect(page.getByRole("status")).toContainText("Wednesday");
  await expect(page.getByRole("status")).toContainText("nothing was booked or sent");
  expect(requests).toEqual([]);

  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByLabel("Service", { exact: true })).toHaveValue("");
});

test("call and text links use the fictional number", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Call", exact: true })).toHaveAttribute("href", "tel:+15550100145");
  await expect(page.getByRole("link", { name: "Text us" })).toHaveAttribute("href", "sms:+15550100145");
});

test("search engines are asked not to list this concept site", async ({ page, request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("unknown addresses are a real 404", async ({ page }) => {
  expect((await page.goto("/nope"))?.status()).toBe(404);
});

test("both pages pass the accessibility checks and fit a small phone", async ({ page }) => {
  for (const path of ["/", "/es"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => `${path}: ${v.id} ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  }
  if (test.info().project.name === "phone") {
    await page.setViewportSize({ width: 360, height: 740 });
    for (const path of ["/", "/es"]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
    }
  }
});
