import { Chat } from '../pages/chat';
import { Treasure } from '../pages/treasure';
import { After, AfterAll, Before, BeforeAll, Status, World, setDefaultTimeout, setWorldConstructor } from '@cucumber/cucumber';
import { chromium, devices, expect, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { Network } from '../helpers/network';
import { Navigation } from '../pages/navigation';
import { Itineraries } from '../pages/itineraries';

export class Visitor extends World<{ device: string }> {
  page!: Page;
  network = new Network();
  navigation!: Navigation;
  treasure!: Treasure;
  chat!: Chat;
  itineraries!: Itineraries;

  async openPage(context: BrowserContext) {
    this.page = await context.newPage();
    this.page.setDefaultTimeout(7_000);
    this.navigation = new Navigation(this.page);
    this.treasure = new Treasure(this.page);
    this.chat = new Chat(this.page, this.network.chat);
    this.itineraries = new Itineraries(this.page, this.network);
  }
}

let browser: Browser;
setWorldConstructor(Visitor);
setDefaultTimeout(20_000);

BeforeAll(async () => { browser = await chromium.launch(); });

Before(async function (this: Visitor, { pickle }) {
  const pwa = pickle.tags.some(tag => tag.name === '@pwa');
  const options = this.parameters.device === 'android' ? devices['Pixel 7'] : devices['Desktop Chrome'];
  const context = await browser.newContext({ ...options, locale: 'pt-PT', serviceWorkers: pwa ? 'allow' : 'block' });
  await this.network.install(context);
  await this.openPage(context);
});

After(async function (this: Visitor, { result }) {
  if (!this.page) return;
  try {
    if (result?.status === Status.FAILED || this.network.unexpected.length) {
      const image = await this.page.screenshot({ fullPage: true }).catch(() => undefined);
      if (image) await this.attach(image, 'image/png');
    }
    expect(this.network.unexpected).toEqual([]);
  } finally {
    this.network.chat.release?.();
    await this.page.context().close();
  }
});

AfterAll(async () => { await browser?.close(); });
