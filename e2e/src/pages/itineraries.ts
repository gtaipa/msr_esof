import { expect, type Page } from '@playwright/test';
import { titles, topics } from '../fixtures/routes';
import type { Network } from '../helpers/network';

export class Itineraries {
  constructor(private page: Page, private network: Network) {}

  private option(name: string) {
    return this.page.getByRole('radio', { name, exact: true });
  }
  private get result() { return this.page.locator('section[aria-live="polite"]'); }
  private get map() { return this.result.getByRole('list', { name: 'Mapa das salas do roteiro' }); }
  private get warning() { return this.result.getByText('Sem ligação ao servidor', { exact: false }); }

  async defaults(minutes: number, topic: string) {
    await expect(this.option(minutes + ' min')).toBeChecked();
    await expect(this.option(topic)).toBeChecked();
    await expect(this.result).toHaveCount(0);
  }

  async byKeyboard() {
    await this.option('60 min').press('ArrowRight');
    await expect(this.option('90 min')).toBeChecked();
    await this.page.keyboard.press('Tab');
    await expect(this.option('Escultura')).toBeFocused();
    await this.page.keyboard.press('ArrowRight');
    await expect(this.option('Pintura')).toBeChecked();
    await this.page.keyboard.press('Tab');
    await expect(this.page.getByRole('button', { name: 'Gerar roteiro' })).toBeFocused();
    await this.page.keyboard.press('Enter');
    await expect.poll(() => this.network.requests).toEqual([{ tempo: 90, tema: 'pintura' }]);
  }

  async request(topic: string, minutes: number) {
    expect(topics[topic]).toBeTruthy();
    await this.option(minutes + ' min').check();
    await this.option(topic).check();
    const previous = this.network.requests.length;
    await this.page.getByRole('button', { name: 'Gerar roteiro' }).click();
    await expect.poll(() => this.network.requests.slice(previous))
      .toEqual([{ tempo: minutes, tema: topics[topic] }]);
  }

  private async verifyMap(rooms: string[]) {
    await expect(this.map).toBeVisible();
    await expect(this.map.locator('strong')).toHaveCount(rooms.length);
    for (const [index, room] of rooms.entries()) {
      const item = this.map.getByRole('listitem').filter({ hasText: 'Sala ' + room });
      await expect(item.locator('strong')).toHaveAttribute('aria-label', 'Passo ' + (index + 1));
      await expect(item.locator('strong')).toHaveText(String(index + 1));
    }
  }

  async fromApi() {
    await expect(this.result.getByRole('heading')).toHaveText('Percurso especial · 21 min');
    await expect(this.warning).toHaveCount(0);
    await expect(this.result.locator('ol strong')).toHaveText(['Luz', 'Mar']);
    await expect(this.result.locator('ol p')).toHaveText(['Museu · Sala 4 · 8 min', 'Museu · Sala 1 · 10 min']);
    await this.verifyMap(['4', '1']);
  }

  async local(total: number, ids: string, rooms: string) {
    const minutes = (this.network.requests.at(-1) as { tempo: number }).tempo;
    expect(total).toBeLessThanOrEqual(minutes);
    await expect(this.warning).toBeVisible();
    await expect(this.result.getByRole('heading')).toHaveText(
      'Roteiro de ' + minutes + ' minutos · ' + total + ' min');
    await expect(this.result.locator('ol strong')).toHaveText(ids.split(',').map(id => titles[id]));
    await this.verifyMap(rooms.split(','));
  }

  async empty() {
    await expect(this.result.getByText('Não há obras deste tema que caibam nesse tempo.')).toBeVisible();
    await expect(this.result.getByRole('list')).toHaveCount(0);
    await expect(this.warning).toHaveCount(0);
  }
}
