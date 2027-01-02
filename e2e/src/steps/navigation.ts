import { Given, When, Then } from '@cucumber/cucumber';
import type { Visitor } from '../hooks/browser';

Given('que abri a aplicação pela primeira vez', function (this: Visitor) {
  return this.navigation.open();
});

Then('vejo a missão sem progresso e as quatro opções de navegação', function (this: Visitor) {
  return this.navigation.verifyHome();
});

When('uso o atalho {string}', function (this: Visitor, name: string) {
  return this.navigation.follow(name, true);
});

When('navego para {string}', function (this: Visitor, name: string) {
  return this.navigation.follow(name);
});

Then('estou em {string}', function (this: Visitor, name: string) {
  return this.navigation.verify(name);
});
