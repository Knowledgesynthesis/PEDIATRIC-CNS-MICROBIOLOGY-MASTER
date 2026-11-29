/* Renders brand icons + social card from public/favicon.svg.
   Uses the Playwright/Chromium available in the dev environment:  node scripts/generate-icons.cjs */
const fs = require('fs')
const path = require('path')
const { chromium } = require('playwright')

const pub = path.join(__dirname, '..', 'public')
const svg = fs.readFileSync(path.join(pub, 'favicon.svg'), 'utf8')
const b64 = Buffer.from(svg).toString('base64')
const src = `data:image/svg+xml;base64,${b64}`

const icon = (size, pad = 0, bg = 'transparent') => `<!doctype html><html><body style="margin:0;background:${bg};width:${size}px;height:${size}px;display:grid;place-items:center">
<img src="${src}" style="width:${size - pad * 2}px;height:${size - pad * 2}px"></body></html>`

const og = `<!doctype html><html><head><style>
body{margin:0;width:1200px;height:630px;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
background:radial-gradient(1200px 600px at 85% -10%,#1e3a8a 0%,transparent 60%),radial-gradient(900px 500px at -10% 110%,#115e59 0%,transparent 55%),#0b1220;color:#e2e8f0;display:flex;align-items:center}
.wrap{padding:0 88px;display:flex;gap:56px;align-items:center}
h1{font-size:68px;line-height:1.02;margin:0 0 22px;letter-spacing:-1.5px;color:#fff;font-weight:800}
p{font-size:30px;margin:0;color:#99f6e4;font-weight:600}
.tags{margin-top:30px;display:flex;flex-wrap:wrap;gap:12px;max-width:760px}
.tags span{font-size:20px;padding:8px 16px;border-radius:999px;background:rgba(148,163,184,.14);color:#cbd5e1;border:1px solid rgba(148,163,184,.25)}
</style></head><body><div class="wrap"><img src="${src}" style="width:240px;height:240px;border-radius:52px;box-shadow:0 30px 80px rgba(13,148,136,.35)">
<div><h1>Pediatric CNS<br>Microbiology Master</h1><p>Evidence-based · Interactive · Pathology-first</p>
<div class="tags"><span>Meningitis</span><span>Encephalitis</span><span>Congenital</span><span>Fungi</span><span>Parasites</span><span>TB</span><span>Abscess</span><span>Prions</span><span>Stains</span></div></div></div></body></html>`

;(async () => {
  const browser = await chromium.launch()
  const page = await browser.newPage({ deviceScaleFactor: 1 })
  const shots = [
    ['pwa-192x192.png', 192, icon(192)],
    ['pwa-512x512.png', 512, icon(512)],
    ['apple-touch-icon-180x180.png', 180, icon(180, 0, '#0b1220')],
    ['favicon-32x32.png', 32, icon(32)],
    ['maskable-icon-512x512.png', 512, icon(512, 92, 'linear-gradient(135deg,#0d9488,#4338ca)')],
  ]
  for (const [name, size, html] of shots) {
    await page.setViewportSize({ width: size, height: size })
    await page.setContent(html)
    await page.waitForTimeout(50)
    await page.screenshot({ path: path.join(pub, name), omitBackground: !name.startsWith('apple') && !name.startsWith('maskable') })
    console.log('wrote', name)
  }
  await page.setViewportSize({ width: 1200, height: 630 })
  await page.setContent(og)
  await page.waitForTimeout(100)
  await page.screenshot({ path: path.join(pub, 'og-image.png') })
  console.log('wrote og-image.png')
  await browser.close()
})()
