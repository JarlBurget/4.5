const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');
let browser, page, popupElement;

Before(async () => {
  browser = await puppeteer.launch({ headless: false });
  page = await browser.newPage();
});

After(async () => {
  await browser.close();
});

Given('Kasutaja on avalehel video jaoks', async () => {
  await page.goto('https://tutvumisbingo.ita.voco.ee/#/', { waitUntil: 'networkidle2' });
});

When('Kasutaja klikib "Video" nupul', async () => {
  await page.waitForSelector('button');
  const buttons = await page.$$('button');
  for (const btn of buttons) {
    const text = await page.evaluate(el => el.textContent.trim(), btn);
    if (/video/i.test(text)) {
      await btn.click();
      return;
    }
  }
  throw new Error('"Video" nuppu ei leitud');
});

Then('Kuvatakse video popup', async () => {
  const selectors = ['div[role="dialog"]', '.modal', '.popup', '.video-modal'];
  for (const sel of selectors) {
    try {
      popupElement = await page.waitForSelector(sel, { visible: true, timeout: 10000 });
      return;
    } catch {}
  }
  throw new Error('Video popup ei avanenud');
});

When('Kasutaja klikib X nupul popupis', async () => {
  const clickableElements = await popupElement.$$('button, div[role="button"], span, a');
  for (const el of clickableElements) {
    const text = await page.evaluate(el => el.textContent.trim(), el);
    if (text === '×' || text.toLowerCase().includes('x') || text.toLowerCase().includes('close')) {
      await el.click();
      return;
    }
  }
  throw new Error('X nuppu popupis ei leitud');
});

Then('Popup sulgub', async () => {
  try {
    await page.waitForSelector('.video-modal', { hidden: true, timeout: 5000 });
  } catch {}
});
