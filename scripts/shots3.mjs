import puppeteer from "puppeteer-core";
const BASE = "https://rosie-builds.github.io/nabd-health";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });

async function shoot(width, height, arabic, file) {
  const ctx = await b.createBrowserContext();
  const p = await ctx.newPage();
  await p.setViewport({ width, height });
  await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await p.goto(BASE + "/", { waitUntil: "networkidle2" });
  if (arabic) {
    await p.click(".lang-toggle");
    await new Promise((r) => setTimeout(r, 900));
  }
  await p.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 500));
    const header = document.querySelector(".site-header");
    if (header) header.style.position = "static";
  });
  const hidden = await p.evaluate(() =>
    [...document.querySelectorAll("section, .quote-card, .cta-band")].filter(
      (el) => Number(getComputedStyle(el).opacity) < 0.9,
    ).length,
  );
  await p.screenshot({ path: file, fullPage: true });
  await ctx.close();
  return hidden;
}

const results = {};
results.hiddenEnDesktop = await shoot(1440, 900, false, "/downloads/shots/home-en-desktop.png");
results.hiddenArDesktop = await shoot(1440, 900, true, "/downloads/shots/home-ar-desktop.png");
results.hiddenEnMobile = await shoot(390, 844, false, "/downloads/shots/home-en-mobile.png");
results.hiddenArMobile = await shoot(390, 844, true, "/downloads/shots/home-ar-mobile.png");

// diagnostic: does the Arabic page reveal sections when motion is allowed?
const ctx = await b.createBrowserContext();
const p = await ctx.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto(BASE + "/", { waitUntil: "networkidle2" });
await p.click(".lang-toggle");
await new Promise((r) => setTimeout(r, 800));
await p.evaluate(async () => {
  const step = 400;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 800));
});
results.arMotionHidden = await p.evaluate(() =>
  [...document.querySelectorAll("section, .quote-card, .cta-band")].filter(
    (el) => Number(getComputedStyle(el).opacity) < 0.9,
  ).map((el) => el.className || el.tagName).slice(0, 10),
);
await ctx.close();
await b.close();
console.log(JSON.stringify(results, null, 1));
