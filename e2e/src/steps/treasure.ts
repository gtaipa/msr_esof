import { Given, When, Then } from '@cucumber/cucumber';
import type { Visitor } from '../hooks/browser';
import { simulateCamera } from '../helpers/camera';

When('submeto o código {string}', function (this: Visitor, code: string) {
  return this.treasure.enter(code);
});

Then('recebo a indicação {string}', function (this: Visitor, text: string) {
  return this.treasure.feedback(text);
});

Then('o contador mostra {int} de 8 obras e {int} pontos', function (this: Visitor, count: number, points: number) {
  return this.treasure.score(count, points);
});

Then('o botão de validação está desativado com o campo vazio ou só com espaços', function (this: Visitor) {
  return this.treasure.verifyEmpty();
});

When('recarrego a caça ao tesouro', async function (this: Visitor) {
  await this.page.reload();
});

When('submeto o código {string} em dois separadores em paralelo', function (this: Visitor, code: string) {
  return this.treasure.submitInParallel(code);
});

Then('apenas um separador confirma a descoberta e o outro avisa da repetição', function (this: Visitor) {
  return this.treasure.verifySingleReward();
});

Given('que a câmara mostra o QR de O Desterro', function (this: Visitor) {
  return simulateCamera(this.page, true);
});

Given('que a permissão da câmara foi recusada', function (this: Visitor) {
  return simulateCamera(this.page, false);
});

When('inicio a leitura por câmara', function (this: Visitor) {
  return this.treasure.startCamera();
});

Then('vejo a alternativa à câmara', function (this: Visitor) {
  return this.treasure.verifyAlternative();
});
