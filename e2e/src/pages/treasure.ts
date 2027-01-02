import { expect, type Page } from '@playwright/test';
import { Navigation } from './navigation';

export class Treasure {
  constructor(private page: Page) {}

  private get input() { return this.page.getByLabel('Ou escreve o código'); }
  private get submit() { return this.page.getByRole('button', { name: 'Validar código' }); }
  private get status() { return this.page.getByRole('status'); }

  async enter(code: string) {
    await this.input.fill(code);
    await this.submit.click();
  }

  async verifyEmpty() {
    await expect(this.submit).toBeDisabled();
    await this.input.fill('   ');
    await expect(this.submit).toBeDisabled();
  }

  async feedback(text: string) {
    await expect(this.status).toContainText(text);
  }

  async score(count: number, points: number) {
    await expect(this.page.getByRole('heading', {
      name: count + ' de 8 obras · ' + points + ' pontos', exact: true,
    })).toBeVisible();
  }

  async startCamera() {
    await this.page.getByRole('button', { name: 'Ler QR Code' }).click();
  }

  async verifyAlternative() {
    await expect(this.page.getByText('Não foi possível usar a câmara. Usa o código escrito abaixo.')).toBeVisible();
    await expect(this.input).toBeEditable();
  }

  async submitInParallel(code: string) {
    const other = await this.page.context().newPage();
    const nav = new Navigation(other);
    await nav.open();
    await nav.follow('Tesouro');
    const second = new Treasure(other);
    await Promise.all([this.input.fill(code), second.input.fill(code)]);
    await Promise.all([this.submit.click(), second.submit.click()]);
  }

  async verifySingleReward() {
    const pages = this.page.context().pages();
    expect(pages).toHaveLength(2);
    const messages = await Promise.all(pages.map(page => page.getByRole('status').innerText()));
    expect(messages.filter(text => text.includes('Encontraste «O Desterro»! +50 pontos.'))).toHaveLength(1);
    expect(messages).toContain('Já tinhas encontrado «O Desterro».');
    for (const page of pages) await new Treasure(page).score(1, 50);
  }
}
