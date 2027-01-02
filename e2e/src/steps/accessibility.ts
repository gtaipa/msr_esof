import { When, Then } from '@cucumber/cucumber';
import type { Visitor } from '../hooks/browser';

When('percorro os separadores com Tab e Enter', function (this: Visitor) {
  return this.navigation.byKeyboard();
});

When('peço pelo teclado um roteiro de Pintura para 90 minutos', function (this: Visitor) {
  return this.itineraries.byKeyboard();
});

When('confirmo o código {string} com Enter', function (this: Visitor, code: string) {
  return this.treasure.enter(code, 'Enter');
});

When('envio a pergunta {string} com Enter', function (this: Visitor, question: string) {
  return this.chat.ask(question, 'Enter');
});

Then('os campos, botões e ligações principais têm nomes acessíveis nos quatro ecrãs', function (this: Visitor) {
  return this.navigation.checkScreens('names');
});

Then('os quatro ecrãs cabem na largura da janela', function (this: Visitor) {
  return this.navigation.checkScreens('width');
});

Then('os botões e ligações dos quatro ecrãs medem pelo menos {int} por {int} píxeis',
  function (this: Visitor, width: number, height: number) {
    return this.navigation.checkScreens({ width, height });
  });
