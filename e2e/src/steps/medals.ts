import { When, Then } from '@cucumber/cucumber';
import type { Visitor } from '../hooks/browser';

When('valido os códigos das obras {string} por ordem', function (this: Visitor, ids: string) {
  return this.treasure.discover(ids.split(','));
});

Then('o total de medalhas é {int} e a nova medalha é {string}',
  function (this: Visitor, count: number, latest: string) {
    return this.treasure.medals(count, latest);
  });

Then('a missão mostra {int} de 8 obras e um total de medalhas igual a {int}',
  function (this: Visitor, count: number, medals: number) {
    return this.treasure.mission(count, medals);
  });
