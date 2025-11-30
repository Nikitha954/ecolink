const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const url = process.argv[2] || 'http://localhost:5173/';
  console.log('Visiting', url);

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();

  const logs = [];
  page.on('console', msg => {
    const type = msg.type();
    const text = msg.text();
    logs.push({ kind: 'console', type, text });
    console.log(`[console:${type}] ${text}`);
  });

  page.on('pageerror', err => {
    logs.push({ kind: 'pageerror', message: err.message, stack: err.stack });
    console.error('[pageerror]', err.message);
  });

  page.on('response', res => {
    const status = res.status();
    const urlR = res.url();
    if (status >= 400) {
      logs.push({ kind: 'response', status, url: urlR });
      console.warn('[response]', status, urlR);
    }
  });

  try {
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 10000 });
    console.log('Page loaded — taking screenshot: tools/headless-screenshot.png');
    await page.screenshot({ path: 'tools/headless-screenshot.png', fullPage: true });

    // Evaluate to see if React inserted anything in #root
    const rootHtml = await page.$eval('#root', el => el.innerHTML);
    console.log('root innerHTML length:', rootHtml.length);
    logs.push({ kind: 'rootHtmlLength', length: rootHtml.length });

  } catch (err) {
    console.error('Navigation error:', err.message);
    logs.push({ kind: 'navigationError', message: err.message, stack: err.stack });
  }

  // Write logs
  fs.writeFileSync('tools/headless-check-output.json', JSON.stringify(logs, null, 2));
  console.log('Wrote tools/headless-check-output.json');

  await browser.close();
  process.exit(0);
})();
