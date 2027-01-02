import { expect, type Page } from '@playwright/test';
import { origin } from '../helpers/network';

const paths: Record<string, string> = {
  'Início': '/', Roteiros: '/roteiros', Tesouro: '/tesouro', 'Chat IA': '/chat',
};

export class Navigation {
  constructor(private page: Page) {}

  private get menu() {
    return this.page.getByRole('navigation', { name: 'Navegação principal' });
  }

  async open() {
    await this.page.goto(origin);
    await this.verify('Início');
  }

  async verifyHome() {
    await expect(this.page.getByRole('progressbar', { name: 'Progresso da missão' }))
      .toHaveAttribute('aria-valuenow', '0');
    await expect(this.menu.getByRole('link')).toHaveText(Object.keys(paths));
  }

  async follow(name: string, shortcut = false) {
    const parent = shortcut ? this.page.getByRole('main') : this.menu;
    await parent.getByRole('link', { name, exact: true }).click();
  }

  async verify(name: string) {
    await expect(this.page).toHaveURL(origin + paths[name]);
    await expect(this.menu.locator('[aria-current="page"]')).toHaveText(name);
    const markers = {
      'Início': this.page.getByRole('heading', { name: 'Obras-Primas do MNSR' }),
      Roteiros: this.page.getByRole('button', { name: 'Gerar roteiro' }),
      Tesouro: this.page.getByPlaceholder('MNSR:OBRA:o1'),
      'Chat IA': this.page.getByRole('heading', { name: 'Pergunta sobre as obras' }),
    };
    await expect(markers[name as keyof typeof markers]).toBeVisible();
  }
}
