import { Given, When, Then } from '@cucumber/cucumber';
import type { Visitor } from '../hooks/browser';

Given('que a API simulada responde com {string}', function (this: Visitor, mode: string) {
  this.network.mode = mode;
});

Then('estão selecionados {int} minutos e {string} sem resultados', function (this: Visitor, minutes: number, topic: string) {
  return this.itineraries.defaults(minutes, topic);
});

When('peço um roteiro de {string} para {int} minutos', function (this: Visitor, topic: string, minutes: number) {
  return this.itineraries.request(topic, minutes);
});

Then('vejo o roteiro da API com as duas obras e as salas pela ordem indicada', function (this: Visitor) {
  return this.itineraries.fromApi();
});

Then('vejo um roteiro local de {int} minutos com as obras {string} e as salas {string}',
  function (this: Visitor, total: number, ids: string, rooms: string) {
    return this.itineraries.local(total, ids, rooms);
  });

Then('vejo a mensagem de ausência de obras sem mapa nem aviso de rede', function (this: Visitor) {
  return this.itineraries.empty();
});
