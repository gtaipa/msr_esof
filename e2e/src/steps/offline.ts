import { readdirSync } from 'node:fs';
import { Given, When } from '@cucumber/cucumber';
import { expect, type Response } from '@playwright/test';
import type { Visitor } from '../hooks/browser';
import { origin } from '../helpers/network';

Given('que a aplicação já está em cache e fiquei sem rede', async function (this: Visitor) {
  expect(await this.page.evaluate(() => navigator.onLine)).toBe(true);
  await this.page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated');
  const cached = await this.page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    const paths = [];
    for (const name of await caches.keys()) {
      const cache = await caches.open(name);
      for (const request of await cache.keys()) {
        if ((await cache.match(request))?.ok) paths.push(new URL(request.url).pathname);
      }
    }
    return { worker: registration.active?.scriptURL, paths };
  });
  const assets = readdirSync('../frontend/dist/assets').map(file => '/assets/' + file);
  expect(cached.worker).toBe(origin + '/sw.js');
  expect(cached.paths).toEqual(expect.arrayContaining([
    '/index.html', '/registerSW.js', '/manifest.webmanifest', '/icon.svg', ...assets,
  ]));
  this.network.offline = true;
  await this.page.context().setOffline(true);
  await this.page.waitForFunction(() => !navigator.onLine);
});

When('recarrego a página sem rede', async function (this: Visitor) {
  const resources: Response[] = [];
  const collect = (response: Response) => {
    if (['document', 'script', 'stylesheet'].includes(response.request().resourceType()))
      resources.push(response);
  };
  this.page.on('response', collect);
  await this.page.reload();
  this.page.off('response', collect);
  expect(resources.map(r => r.request().resourceType())).toEqual(
    expect.arrayContaining(['document', 'script', 'stylesheet']));
  for (const resource of resources) {
    expect(resource.ok() && resource.fromServiceWorker(), resource.url()).toBe(true);
  }
  expect(await this.page.evaluate(() => navigator.onLine)).toBe(false);
});

When('fecho e volto a abrir a aplicação sem rede', async function (this: Visitor) {
  const context = this.page.context();
  await this.page.close();
  await this.openPage(context);
  const response = await this.page.goto(origin);
  expect(response?.fromServiceWorker()).toBe(true);
  expect(await this.page.evaluate(() => navigator.onLine)).toBe(false);
  await this.navigation.verify('Início');
});

When('recupero a ligação', async function (this: Visitor) {
  await this.page.context().setOffline(false);
  this.network.offline = false;
  await this.page.waitForFunction(() => navigator.onLine);
});
