#!/usr/bin/env node
// QA play harness: plays the game in a real browser the way a person would,
// following a scenario file, and saves screenshots plus a report.
//
// Usage: node qa/harness.js <scenario.json> [outDir]
//
// Scenario format (see qa/scenarios/smoke.json):
// {
//   "name": "smoke",
//   "viewports": ["desktop", "phone"],      // any of: desktop, phone, tablet
//   "steps": [
//     { "wait": 1500 },                       // pause in ms
//     { "press": "ArrowRight", "hold": 400 }, // key press, optional hold in ms
//     { "tap": [0.5, 0.6] },                  // tap/click at fraction of the canvas
//     { "hold": [0.5, 0.6], "ms": 900 },      // press and hold on the canvas
//     { "swipe": [[0.3, 0.6], [0.6, 0.6]] },  // drag across the canvas
//     { "shot": "name" },                     // one screenshot of the game
//     { "burst": "name", "count": 8, "every": 80 } // frame series + contact sheet
//   ]
// }
//
// Output in outDir (default qa/runs/<timestamp>-<name>/):
//   <viewport>-<shot>.png, <viewport>-<burst>-sheet.png and report.json with
//   console errors, page errors, failed requests and the list of images.

const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.b64': 'text/plain' };

function serve() {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    const file = path.join(ROOT, urlPath.endsWith('/') ? urlPath + 'index.html' : urlPath);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404); res.end('not found'); return;
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

const VIEWPORTS = {
  desktop: { viewport: { width: 1200, height: 800 } },
  phone: devices['iPhone 13'],
  tablet: devices['iPad Mini'],
};

async function contactSheet(browser, files, out) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 400 } });
  const imgs = files.map((f, i) =>
    `<figure><img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${i + 1}</figcaption></figure>`).join('');
  await page.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;background:#222;padding:6px}
    figure{margin:0;position:relative}img{width:100%;display:block}
    figcaption{position:absolute;top:4px;left:6px;color:#fff;font:700 18px sans-serif;text-shadow:0 0 4px #000}</style>${imgs}`);
  await page.screenshot({ path: out, fullPage: true });
  await page.close();
}

async function run(scenarioPath, outDir) {
  const scenario = JSON.parse(fs.readFileSync(scenarioPath, 'utf8'));
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  outDir = path.resolve(outDir || path.join(ROOT, 'qa', 'runs', `${stamp}-${scenario.name || 'run'}`));
  fs.mkdirSync(outDir, { recursive: true });

  const server = await serve();
  const url = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch();
  const report = { scenario: scenario.name, url: 'index.html', viewports: {} };

  for (const vpName of scenario.viewports || ['desktop']) {
    const context = await browser.newContext(VIEWPORTS[vpName] || VIEWPORTS.desktop);
    const page = await context.newPage();
    const log = { consoleErrors: [], pageErrors: [], failedRequests: [], images: [] };
    page.on('console', m => { if (m.type() === 'error') log.consoleErrors.push(m.text()); });
    page.on('pageerror', e => log.pageErrors.push(e.message));
    page.on('requestfailed', r => log.failedRequests.push(r.url()));
    page.on('response', r => { if (r.status() >= 400) log.failedRequests.push(`${r.status()} ${r.url()}`); });

    await page.goto(url);
    const canvas = page.locator('canvas').first();
    await canvas.waitFor();
    const at = async ([fx, fy]) => {
      const b = await canvas.boundingBox();
      return [b.x + b.width * fx, b.y + b.height * fy];
    };
    const shoot = async name => {
      const file = path.join(outDir, `${vpName}-${name}.png`);
      await canvas.screenshot({ path: file });
      log.images.push(path.relative(ROOT, file));
      return file;
    };

    for (const step of scenario.steps || []) {
      if (step.wait) await page.waitForTimeout(step.wait);
      else if (step.press) {
        if (step.hold) { await page.keyboard.down(step.press); await page.waitForTimeout(step.hold); await page.keyboard.up(step.press); }
        else await page.keyboard.press(step.press);
      } else if (step.tap) {
        const [x, y] = await at(step.tap);
        if (VIEWPORTS[vpName]?.hasTouch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
      } else if (step.hold) {
        const [x, y] = await at(step.hold);
        await page.mouse.move(x, y); await page.mouse.down(); await page.waitForTimeout(step.ms || 800); await page.mouse.up();
      } else if (step.swipe) {
        const [[x1, y1], [x2, y2]] = [await at(step.swipe[0]), await at(step.swipe[1])];
        await page.mouse.move(x1, y1); await page.mouse.down();
        await page.mouse.move(x2, y2, { steps: 12 }); await page.mouse.up();
      } else if (step.shot) await shoot(step.shot);
      else if (step.burst) {
        const files = [];
        for (let i = 0; i < (step.count || 8); i++) {
          files.push(await shoot(`${step.burst}-${String(i + 1).padStart(2, '0')}`));
          await page.waitForTimeout(step.every || 80);
        }
        const sheet = path.join(outDir, `${vpName}-${step.burst}-sheet.png`);
        await contactSheet(browser, files, sheet);
        log.images.push(path.relative(ROOT, sheet));
      }
    }
    report.viewports[vpName] = log;
    await context.close();
  }

  await browser.close();
  server.close();
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
  console.log(`QA run saved to ${path.relative(ROOT, outDir)}`);
  for (const [vp, log] of Object.entries(report.viewports)) {
    console.log(`${vp}: ${log.images.length} images, ${log.consoleErrors.length} console errors, ` +
      `${log.pageErrors.length} page errors, ${log.failedRequests.length} failed requests`);
  }
}

if (!process.argv[2]) { console.error('Usage: node qa/harness.js <scenario.json> [outDir]'); process.exit(2); }
run(process.argv[2], process.argv[3]).catch(e => { console.error(e); process.exit(1); });
