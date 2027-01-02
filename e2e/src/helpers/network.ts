import { readdirSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';
import type { BrowserContext } from '@playwright/test';
import { response } from '../fixtures/routes';

export const origin = 'https://mnsr.test';

export class Network {
  mode = '';
  offline = false;
  requests: unknown[] = [];
  unexpected: string[] = [];

  async install(context: BrowserContext) {
    // Serve only files in the production build. No port or backend is needed.
    const root = resolve('../frontend/dist');
    const assets = new Map(readdirSync(root, { recursive: true, withFileTypes: true })
      .filter(file => file.isFile()).map(file => {
        const path = resolve(file.parentPath, file.name);
        return ['/' + relative(root, path).split(sep).join('/'), path] as const;
      }));

    context.on('request', request => {
      if (request.url() === origin + '/api/roteiros' && request.method() === 'POST')
        this.requests.push(request.postDataJSON());
    });
    await context.route('**/*', async route => {
      // Playwright can fulfil requests even in offline mode, including API calls.
      if (this.offline) return route.abort('internetdisconnected');
      const request = route.request();
      const url = new URL(request.url());
      if (url.origin === origin && url.pathname === '/api/roteiros' && request.method() === 'POST') {
        const body = request.postDataJSON();
        switch (this.mode) {
          case 'falha de rede': return route.abort('internetdisconnected');
          case '503': return route.fulfill({ status: 503 });
          case 'resposta incompleta': return route.fulfill({ json: {} });
          case 'sucesso':
          case 'lista vazia':
            return route.fulfill({ json: response(body.tempo, body.tema, this.mode === 'lista vazia') });
        }
      }
      const path = assets.get(request.isNavigationRequest() && ['/', '/tesouro', '/roteiros', '/chat'].includes(url.pathname) ? '/index.html' : url.pathname);
      if (url.origin === origin && path && request.method() === 'GET') return route.fulfill({ path });
      this.unexpected.push(request.method() + ' ' + url.pathname);
      await route.abort();
    });
  }
}
