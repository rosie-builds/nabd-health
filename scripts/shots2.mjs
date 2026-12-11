import puppeteer from "puppeteer-core";
const BASE = "https://rosie-builds.github.io/nabd-health";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });

async function shoot(width, height, arabic, file) {
  const ctx = await b.createBrowserContext();
  const p = await ctx.newPage();
  await p.setViewport({ width, height });
  await p.goto(BASE + "/", { waitUntil: "networkidle2" });
  if (arabic) {
    await p.click(".lang-toggle");
    await new Promise((r) => setTimeout(r, 1400));
  }
  await p.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 600));
    const header = document.querySelector(".site-header");
    if (header) header.style.position = "static";
  });
  await p.screenshot({ path: file, fullPage: true });
  await ctx.close();
}

await shoot(1440, 900, true, "/downloads/shots/home-ar-desktop.png");
await shoot(390, 844, true, "/downloads/shots/home-ar-mobile.png");
await shoot(390, 844, false, "/downloads/shots/home-en-mobile.png");
await b.close();
console.log("done");
