// servidor local + Chrome sem tela: renderiza quadro a quadro e grava PNG. uso: node render.mjs <pasta> [quadros "0-143" ou "10,40"]
import http from "http";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import path from "path";
import puppeteer from "puppeteer-core";
const ROOT = path.resolve("."), TYPES = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png", ".json": "application/json" };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split("?")[0])); if (!p.startsWith(ROOT) || !existsSync(p)) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(p)] || "application/octet-stream" }); res.end(readFileSync(p)); }).listen(8766);
const out = process.argv[2] || "frames3d"; mkdirSync(out, { recursive: true });
const arg = process.argv[3] || "0-143", list = arg.includes("-") ? (([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i))(arg.split("-").map(Number)) : arg.split(",").map(Number);
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--window-size=1080,1920"] });
const page = await browser.newPage(); await page.setViewport({ width: 1080, height: 1920 });
page.on("console", (m) => console.log("[page]", m.text())); page.on("pageerror", (e) => console.log("[erro]", e.message));
const CFGN = process.argv[4]; await page.goto(`http://localhost:8766/gen.html?cfg=${CFGN}`); await page.waitForFunction("window.ready === true", { timeout: 60000 });
const t0 = Date.now();
const TMAP = process.argv[5] ? JSON.parse(readFileSync(process.argv[5], "utf8")) : null;
for (const f of list) {
  await page.evaluate((f) => window.renderFrame(f), TMAP ? TMAP[f] : f);
  const data = await page.evaluate(() => document.querySelector("canvas").toDataURL("image/png"));
  writeFileSync(`${out}/f${String(f).padStart(4, "0")}.png`, Buffer.from(data.split(",")[1], "base64"));
}
console.log(`ok ${list.length} quadros em ${((Date.now() - t0) / 1000).toFixed(1)} s`);
await browser.close(); server.close();
