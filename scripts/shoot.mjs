import puppeteer from "puppeteer-core";
import fs from "node:fs";

const BASE = process.env.PREVIEW_BASE || "http://127.0.0.1:4321/nabd-health";
const OUT = "/downloads/shots";
fs.mkdirSync(OUT, { recursive: true });

const pages = [
  ["home", "/"],
  ["talent", "/talent/"],
  ["profile", "/talent/mariam-elsayed/"],
  ["facilities", "/facilities/"],
  ["facility", "/facilities/nile-crest-medical/"],
  ["jobs", "/jobs/"],
  ["for-facilities", "/for-facilities/"],
];

const viewports = [
  ["desktop", 1440, 900],
  ["mobile", 390, 844],
];

const report = { pages: [], console: [], failedRequests: [], checks: [] };

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
});

async function settle(page) {
  await page.evaluate(async () => {
    await new Promise((r) => setTimeout(r, 150));
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 400));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

for (const [vpName, width, height] of viewports) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });

  page.on("console", (msg) => {
    if (msg.type() === "error") report.console.push({ vp: vpName, text: msg.text() });
  });
  page.on("pageerror", (err) => report.console.push({ vp: vpName, text: `pageerror: ${err.message}` }));
  page.on("requestfailed", (req) =>
    report.failedRequests.push({ vp: vpName, url: req.url(), error: req.failure()?.errorText }),
  );
  page.on("response", (res) => {
    if (res.status() >= 400) report.failedRequests.push({ vp: vpName, url: res.url(), status: res.status() });
  });

  for (const [name, path] of pages) {
    const url = BASE + path;
    await page.goto(url, { waitUntil: "networkidle2", timeout: 45000 });
    await settle(page);

    const info = await page.evaluate(() => {
      const docW = document.documentElement.scrollWidth;
      const winW = window.innerWidth;
      const broken = [...document.images]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.src);
      const overflowing = [...document.querySelectorAll("body *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.right > window.innerWidth + 1.5 || r.left < -1.5);
        })
        .slice(0, 8)
        .map((el) => `${el.tagName}.${el.className}`.slice(0, 90));
      return {
        title: document.title,
        docW,
        winW,
        height: document.body.scrollHeight,
        images: document.images.length,
        broken,
        overflowing,
        dir: document.documentElement.dir,
        lang: document.documentElement.lang,
      };
    });

    report.pages.push({ vp: vpName, name, url, ...info });

    await page.evaluate(() => {
      const header = document.querySelector(".site-header");
      if (header) header.setAttribute("data-sticky", header.style.position || "sticky");
      if (header) header.style.position = "static";
    });
    await page.screenshot({ path: `${OUT}/${name}-${vpName}.png`, fullPage: true });
    await page.evaluate(() => {
      const header = document.querySelector(".site-header");
      if (header) header.style.position = "";
    });
  }

  await page.close();
}

// interaction checks on desktop
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const ic = {};

await page.goto(`${BASE}/talent/`, { waitUntil: "networkidle2" });
await page.type('input[type="search"]', "ICU");
await new Promise((r) => setTimeout(r, 700));
ic.talentSearch = await page.evaluate(() => ({
  cards: document.querySelectorAll(".person-card").length,
  count: document.querySelector(".results-count strong")?.textContent,
}));

await page.evaluate(() => {
  const sel = document.querySelectorAll(".filter-bar select");
  sel[0].value = "pediatrics";
  sel[0].dispatchEvent(new Event("change", { bubbles: true }));
});
await new Promise((r) => setTimeout(r, 500));
ic.talentFilter = await page.evaluate(() => ({
  cards: document.querySelectorAll(".person-card").length,
  count: document.querySelector(".results-count strong")?.textContent,
}));

await page.goto(`${BASE}/jobs/`, { waitUntil: "networkidle2" });
await page.click(".job-card .btn");
await new Promise((r) => setTimeout(r, 600));
ic.dialogOpen = await page.evaluate(() => Boolean(document.querySelector('[role="dialog"]')));
await page.type(".dialog input[type=text]", "Test User");
await page.type(".dialog input[type=email]", "test@example.com");
await page.click(".dialog .checkbox input");
await page.click(".dialog button[type=submit]");
await new Promise((r) => setTimeout(r, 600));
ic.dialogSuccess = await page.evaluate(() => ({
  success: Boolean(document.querySelector(".dialog-success")),
  reference: document.querySelector(".success-ref strong")?.textContent,
}));
await page.screenshot({ path: `${OUT}/dialog-apply-desktop.png` });
await page.keyboard.press("Escape");

await page.goto(`${BASE}/`, { waitUntil: "networkidle2" });
await page.click(".lang-toggle");
await new Promise((r) => setTimeout(r, 900));
ic.arabic = await page.evaluate(() => ({
  dir: document.documentElement.dir,
  lang: document.documentElement.lang,
  h1: document.querySelector("h1")?.textContent?.trim().slice(0, 60),
  overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
}));
await page.screenshot({ path: `${OUT}/home-arabic-desktop.png`, fullPage: true });

await page.setViewport({ width: 390, height: 844 });
await page.goto(`${BASE}/`, { waitUntil: "networkidle2" });
await page.click(".menu-button");
await new Promise((r) => setTimeout(r, 500));
ic.mobileMenu = await page.evaluate(() => Boolean(document.querySelector(".mobile-nav")));
await page.screenshot({ path: `${OUT}/mobile-menu.png` });

report.interactions = ic;

// service worker + manifest
const sw = await page.evaluate(async () => {
  const reg = await navigator.serviceWorker.getRegistration();
  const man = await fetch("./manifest.webmanifest").then((r) => r.json());
  return { swScope: reg?.scope ?? null, swActive: Boolean(reg?.active), manifestName: man.name, icons: man.icons.length };
});
report.pwa = sw;

await browser.close();
fs.writeFileSync("/tmp/report.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2).slice(0, 6000));
