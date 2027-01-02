import type { Request, Route } from '@playwright/test';
import { multiple, replies, unknown } from '../fixtures/chat';

export class ChatApi {
  requests: Request[] = [];
  mode = 'sucesso';
  private pending?: Promise<void>;
  release?: () => void;

  delay() {
    this.pending = new Promise(resolve => { this.release = resolve; });
  }

  async respond(route: Route) {
    await this.pending;
    switch (this.mode) {
      case '422':
      case '500':
      case '503': return route.fulfill({ status: Number(this.mode) });
      case 'interrupção': return route.abort('connectionreset');
      case 'JSON inválido': return route.fulfill({ contentType: 'application/json', body: '{' });
      case 'incompleta': return route.fulfill({ json: { encontrou: true } });
      case 'várias fontes': return route.fulfill({ json: multiple });
      case 'sem informação': return route.fulfill({ json: unknown });
      case 'sucesso': {
        const { faixaEtaria } = route.request().postDataJSON();
        const resposta = replies[faixaEtaria as keyof typeof replies];
        return route.fulfill({ json: { resposta, encontrou: true, fontes: ['O Desterro'] } });
      }
      default: throw new Error('Modo de chat desconhecido: ' + this.mode);
    }
  }
}
