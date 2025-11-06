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

Given('Kasutaja on mängu lehel kaardisüsteemi jaoks', async () => {
  await page.goto('https://tutvumisbingo.ita.voco.ee/#/game', { waitUntil: 'networkidle2' });
});

When('Kasutaja klikib vähemalt ühel kaardil', async () => {
  await page.waitForSelector('button[data-testid^="cell-"]');
  const card = await page.$('button[data-testid^="cell-"]');
  await card.click();
});

Then('Kuvatakse küsimuste modal kaardile', async () => {
  await page.waitForSelector('div[role="dialog"]', { visible: true });
});
