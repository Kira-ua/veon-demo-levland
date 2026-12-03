// Key scenarios of the homepage (ux/demo-home.md §3, §8) in a real browser.
// Playwright comes from the studio tools (~/.veon/tools), nothing is installed into the project.
// Usage: node tests/e2e/home.check.mjs http://localhost:4321/
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import fs from "node:fs";

const require = createRequire(path.join(os.homedir(), ".veon", "tools", "package.json"));
const { chromium } = require("playwright");
const url = process.argv[2] || "http://localhost:4321/";
let exe;
try { exe = JSON.parse(fs.readFileSync(path.join(os.homedir(), ".veon", "env.json"), "utf8")).chrome_path; } catch { /* default browser */ }
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const results = [];
const check = (name, ok, info = "") => { results.push(ok); console.log(`${ok ? "PASS" : "FAIL"} ${name}${info ? ` (${info})` : ""}`); };

// 390: first screen, call in one tap, menu, scheme anchor, bottom bar
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(url, { waitUntil: "networkidle" });
  const h1 = await page.locator("h1").boundingBox();
  const cta = await page.locator("#hero .hero__cta").boundingBox();
  check("390: H1 and call button on the first screen", !!h1 && !!cta && cta.y + cta.height <= 844);
  check("390: hero call is tel:", (await page.locator("#hero .hero__cta").getAttribute("href")) === "tel:+380685887755");
  check("390: header call icon visible", await page.locator(".header__icon--call").isVisible());
  await page.locator(".header__menu-btn").click();
  check("390: menu opens", await page.locator("#menu").isVisible());
  check("390: focus inside menu", await page.evaluate(() => document.getElementById("menu")?.contains(document.activeElement) ?? false));
  await page.keyboard.press("Escape");
  check("390: Esc closes menu, focus back", !(await page.locator("#menu").isVisible()) && (await page.evaluate(() => document.activeElement?.classList.contains("header__menu-btn") ?? false)));
  check("390: bottom bar hidden on first screen", !(await page.locator(".bar").evaluate((el) => el.classList.contains("is-shown"))));
  await page.locator('.pin[href="#location-pasichna"]').click();
  await page.waitForTimeout(900);
  check("390: scheme mane leads to its card", (await page.evaluate(() => location.hash)) === "#location-pasichna" && (await page.locator("#location-pasichna").isVisible()));
  check("390: bottom bar shown after the first screen", await page.locator(".bar").evaluate((el) => el.classList.contains("is-shown")));
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  check("390: no horizontal scroll", sw <= 390, `scrollWidth ${sw}`);
  await page.close();
}

// 1440: header number, tabs, FutureLink, links
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: "networkidle" });
  check("1440: number in header", await page.locator(".header__tel").isVisible());
  check("1440: five manes + school on the scheme", (await page.locator(".pin").count()) === 6);
  await page.evaluate(() => document.getElementById("formats")?.scrollIntoView({ behavior: "instant" }));
  await page.waitForTimeout(300);
  await page.locator('.formats__tab[data-hours="5"]').click();
  await page.waitForTimeout(800);
  const off = await page.locator(".mane__fill.is-off").count();
  check("1440: mini-kindergarten fills 5 of 11 petals", off === 6 && (await page.locator("[data-dial-hours]").textContent()) === "5");
  const fl = page.locator(".future-link").first();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await fl.hover();
  await page.waitForTimeout(400);
  check("1440: FutureLink shows «Розділ у розробці» on hover", (await fl.locator(".future-link__note").evaluate((el) => getComputedStyle(el).opacity)) === "1");
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href") || ""));
  check("1440: no links to the old site", !hrefs.some((h) => /levland\.com\.ua/.test(h)));
  check("1440: no empty or # links", !hrefs.some((h) => h === "" || h === "#"));
  check("1440: data-rec present", (await page.locator("[data-rec]").count()) >= 8);
  await page.close();
}

// No scripting: content visible
{
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  const op = await page.locator(".pin__mark").first().evaluate((el) => getComputedStyle(el).opacity);
  check("no JS: scheme manes visible", op === "1");
  check("no JS: dial filled", (await page.locator(".mane__fill").first().evaluate((el) => getComputedStyle(el).opacity)) === "1");
  await ctx.close();
}

// Reduced motion: everything in place
{
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  const anim = await page.locator(".pin__mark").first().evaluate((el) => getComputedStyle(el).animationName);
  check("reduced motion: no pin animation", anim === "none");
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r).length;
console.log(failed ? `RESULT: FAIL (${failed})` : `RESULT: PASS (${results.length})`);
process.exit(failed ? 1 : 0);
