import puppeteer from "puppeteer-core";
const BASE = "https://rosie-builds.github.io/nabd-health";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const out = { pages: [], console: [], failed: [] };
for (const [vp, w, h] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h });
  p.on("console", (m) => { if (m.type() === "error") out.console.push(m.text()); });
  p.on("pageerror", (e) => out.console.push("pageerror: " + e.message));
  p.on("response", (r) => { if (r.status() >= 400) out.failed.push(r.status() + " " + r.url()); });
  for (const path of ["/", "/talent/", "/talent/mariam-elsayed/", "/facilities/", "/jobs/", "/for-facilities/"]) {
    await p.goto(BASE + path, { waitUntil: "networkidle2", timeout: 60000 });
    await p.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); }
      window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 300));
    });
    out.pages.push(await p.evaluate((path) => ({
      path,
      title: document.title,
      imgs: document.images.length,
      broken: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.currentSrc),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      h1: document.querySelector("h1")?.textContent?.slice(0, 60),
    }), path));
  }
  if (vp === "desktop") await p.screenshot({ path: "/downloads/shots-live/home-desktop.png" });
  await p.close();
}
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto(BASE + "/", { waitUntil: "networkidle2" });
await p.click(".lang-toggle");
await new Promise(r => setTimeout(r, 1200));
out.arabic = await p.evaluate(() => ({ dir: document.documentElement.dir, h1: document.querySelector("h1")?.textContent?.trim() }));
await p.screenshot({ path: "/downloads/shots-live/home-arabic.png" });
out.pwa = await p.evaluate(async () => {
  const reg = await navigator.serviceWorker.getRegistration();
  const man = await fetch("./manifest.webmanifest").then(r => r.json());
  return { sw: Boolean(reg), scope: reg?.scope, icons: man.icons.map(i => i.sizes) };
});
await b.close();
console.log(JSON.stringify(out, null, 1));
