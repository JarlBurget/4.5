const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');
let browser, page;

Before(async () => {
  browser = await puppeteer.launch({ headless: false });
  page = await browser.newPage();
});

After(async () => {
  await browser.close();
});

Given('Kasutaja on avalehel mängu jaoks', async () => {
  await page.goto('https://tutvumisbingo.ita.voco.ee/#/', { waitUntil: 'networkidle2' });
});

When('Kasutaja klikib "Mängi" nupul', async () => {
  await page.waitForSelector('button');
  const buttons = await page.$$('button');
  for (const btn of buttons) {
    const text = await page.evaluate(el => el.textContent.trim(), btn);
    if (text.toLowerCase().includes('mängi')) {
      await btn.click();
      return;
    }
  }
  throw new Error('"Mängi" nuppu ei leitud');
});

Then('Kasutaja suunatakse mängu lehele', async () => {
  await page.waitForFunction(() => window.location.hash.includes('#/game'), { timeout: 10000 });
});

Then('Kasutaja näeb Java kaarti ja klikib sellel', async () => {
  await page.waitForSelector('button[data-testid="cell-java"]');
  const javaCell = await page.$('button[data-testid="cell-java"]');
  await javaCell.click();
});

Then('Kuvatakse küsimuste modal mängule', async () => {
  await page.waitForSelector('div[role="dialog"]', { visible: true });
});
