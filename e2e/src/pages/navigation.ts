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

  async byKeyboard() {
    for (const name of ['Validar chegada', 'Escolher roteiro']) {
      await this.page.keyboard.press('Tab');
      await expect(this.page.getByRole('link', { name })).toBeFocused();
    }
    for (const name of Object.keys(paths)) {
      await this.page.keyboard.press('Tab');
      await expect(this.menu.getByRole('link', { name, exact: true })).toBeFocused();
      await this.page.keyboard.press('Enter');
      await this.verify(name);
    }
  }

  async checkScreens(check: 'names' | 'width' | { width: number; height: number }) {
    for (const name of Object.keys(paths)) {
      if (name !== 'Início') await this.follow(name);
      await this.verify(name);
      if (check === 'width') {
        const overflow = await this.page.evaluate(() =>
          document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, name).toBeLessThanOrEqual(0);
        continue;
      }

      const buttons = this.page.getByRole('button');
      const links = this.page.getByRole('link');
      await expect(links).toHaveCount(name === 'Início' ? 6 : 4);
      await expect(buttons).toHaveCount(name === 'Início' ? 0 : name === 'Tesouro' ? 2 : 1);
      const actions = buttons.or(links);
      if (check === 'names') {
        const fields = this.page.getByRole('textbox').or(this.page.getByRole('radio'));
        const counts: Record<string, number> = { 'Início': 0, Roteiros: 6, Tesouro: 1, 'Chat IA': 4 };
        await expect(fields).toHaveCount(counts[name]);
        for (const control of await actions.or(fields).all()) await expect(control).toHaveAccessibleName(/\S/);
      } else {
        for (const action of await actions.all()) {
          await expect(action).toBeVisible();
          const box = await action.boundingBox();
          const label = name + ' · ' + await action.innerText();
          expect(box?.width, label).toBeGreaterThanOrEqual(check.width);
          expect(box?.height, label).toBeGreaterThanOrEqual(check.height);
        }
      }
    }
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
