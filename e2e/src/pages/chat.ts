import { expect, type Page } from '@playwright/test';
import type { ChatApi } from '../helpers/chat';
import { origin } from '../helpers/network';

export class Chat {
  constructor(private page: Page, private api: ChatApi) {}

  private get field() { return this.page.getByRole('textbox', { name: 'A tua pergunta' }); }
  private get send() { return this.page.getByRole('button', { name: 'Perguntar' }); }
  private get messages() {
    return this.page.getByRole('list', { name: 'Conversa' }).getByRole('listitem');
  }
  private radio(name: string) { return this.page.getByRole('radio', { name, exact: true }); }

  async initial() {
    await expect(this.page.getByRole('group', { name: 'Quem está a perguntar?' })).toBeVisible();
    await expect(this.page.getByRole('radio')).toHaveCount(3);
    await expect(this.radio('Adulto')).toBeChecked();
    for (const name of ['Criança', 'Jovem']) await expect(this.radio(name)).not.toBeChecked();
    await expect(this.field).toBeEditable();
    await expect(this.field).toHaveValue('');
    await expect(this.send).toBeDisabled();
    await expect(this.messages).toHaveCount(0);
  }

  async choose(name: string) {
    await this.radio(name).check();
    await expect(this.radio(name)).toBeChecked();
  }

  async ask(text: string, key?: 'Enter') {
    const index = await this.messages.count();
    await this.field.fill(text);
    if (key) await this.field.press(key);
    else await this.send.click();
    await expect(this.field).toHaveValue('');
    await expect(this.messages.nth(index).getByRole('paragraph'))
      .toHaveText(['Tu', text.trim().slice(0, 500)]);
  }

  async answer(turn: number, text: string, sources?: string) {
    await expect(this.messages).toHaveCount(turn * 2);
    const last = this.messages.last();
    await expect(last).toBeVisible();
    await expect(last.getByRole('paragraph')).toHaveText(
      sources ? ['Guia', text, 'Fonte: ' + sources] : ['Guia', text]);
  }

  async history(lines: string[]) {
    await expect(this.messages.getByRole('paragraph')).toHaveText(lines);
  }

  async request(count: number, question: string, age: string) {
    await expect.poll(() => this.api.requests.length).toBe(count);
    const request = this.api.requests[count - 1];
    expect(request.url()).toBe(origin + '/api/ia/chat');
    expect(request.method()).toBe('POST');
    expect(request.headers()['content-type']).toBe('application/json');
    expect(request.postDataJSON()).toEqual({ pergunta: question, faixaEtaria: age });
  }

  async empty() {
    for (const value of ['', '   ']) {
      await this.field.fill(value);
      await expect(this.send).toBeDisabled();
      await this.field.press('Enter');
    }
    await expect(this.messages).toHaveCount(0);
    expect(this.api.requests).toHaveLength(0);
  }

  async waiting() {
    await expect(this.messages.last()).toHaveText('O guia está a pensar…');
    await this.field.fill('Outra pergunta?');
    await expect(this.send).toBeDisabled();
    await this.field.press('Enter');
    await expect(this.messages).toHaveCount(2);
    expect(this.api.requests).toHaveLength(1);
  }
}
