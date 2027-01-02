import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { Visitor } from '../hooks/browser';
import { errors, multiple, replies, unknown } from '../fixtures/chat';

Then('vejo a conversa vazia com Adulto selecionado e as três faixas etárias', function (this: Visitor) {
  return this.chat.initial();
});

Then('não consigo enviar uma pergunta vazia ou só com espaços', function (this: Visitor) {
  return this.chat.empty();
});

Given('que o serviço do guia simula {string}', function (this: Visitor, mode: string) {
  this.network.chat.mode = mode;
});

When('escolho a faixa {string}', function (this: Visitor, name: string) {
  return this.chat.choose(name);
});

When('pergunto {string}', function (this: Visitor, question: string) {
  return this.chat.ask(question);
});

Then('houve {int} pedido(s) de chat com {string} para {string}',
  function (this: Visitor, count: number, question: string, age: string) {
    return this.chat.request(count, question, age);
  });

Then('a resposta {int} é {string} com fonte {string}',
  function (this: Visitor, turn: number, text: string, sources: string) {
    return this.chat.answer(turn, text, sources);
  });

Then('vejo as duas trocas por ordem e a segunda sem fonte', function (this: Visitor) {
  return this.chat.history([
    'Tu', 'E as duas obras?', 'Guia', multiple.resposta, 'Fonte: O Desterro, Flor Agreste',
    'Tu', 'Vai chover?', 'Guia', unknown.resposta,
  ]);
});

When('tento enviar 501 caracteres', function (this: Visitor) {
  return this.chat.ask('á'.repeat(500) + '?');
});

Then('vejo a resposta do guia e só os primeiros 500 caracteres foram enviados', async function (this: Visitor) {
  await this.chat.answer(1, replies.adulto, 'O Desterro');
  await this.chat.request(1, 'á'.repeat(500), 'adulto');
});

Given('que a resposta fica pendente', function (this: Visitor) {
  this.network.chat.delay();
});

Then('vejo o estado de espera e não consigo enviar outra pergunta', function (this: Visitor) {
  return this.chat.waiting();
});

When('chega a resposta pendente', function (this: Visitor) {
  this.network.chat.release!();
});

Then('recebo a resposta para adulto sem duplicação', async function (this: Visitor) {
  await this.chat.answer(1, replies.adulto, 'O Desterro');
  expect(this.network.chat.requests).toHaveLength(1);
});

Then('vejo um aviso de {string} sem fontes', async function (this: Visitor, error: keyof typeof errors) {
  expect(await this.page.evaluate(() => navigator.onLine)).toBe(!this.network.offline);
  await this.chat.answer(1, errors[error]);
});

Then('nenhum pedido chegou a sair do navegador', function (this: Visitor) {
  expect(this.network.chat.requests).toHaveLength(0);
});
