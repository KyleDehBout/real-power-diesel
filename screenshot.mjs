import puppeteer from './node_modules/puppeteer/lib/puppeteer/puppeteer.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, 'temporary screenshots');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const url   = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

// Auto-increment: find highest existing N
const existing = fs.readdirSync(outDir)
  .map(f => { const m = f.match(/^screenshot-(\d+)/); return m ? parseInt(m[1]) : 0; });
const n = (existing.length ? Math.max(...existing) : 0) + 1;

const filename = label
  ? `screenshot-${n}-${label}.png`
  : `screenshot-${n}.png`;
const outPath = path.join(outDir, filename);

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

// Dismiss intro overlay if present (press Escape)
await page.keyboard.press('Escape');
await new Promise(r => setTimeout(r, 1200));

// If URL has a hash, scroll to that section id
const hash = new URL(url).hash?.slice(1);
if (hash) {
  await page.evaluate(id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, hash);
  await new Promise(r => setTimeout(r, 400));
}

// fullpage flag: pass 'full' as label to capture entire page
const fullPage = label === 'full';
await page.screenshot({ path: outPath, fullPage });
await browser.close();

console.log(`Saved: temporary screenshots/${filename}`);
