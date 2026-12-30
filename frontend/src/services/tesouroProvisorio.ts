import { readQrCode } from './qr';
import type { ServicoTesouro, Validacao } from './tesouro';

// Versão em memória (perde-se ao recarregar a página), usada nos testes dos ecrãs.
// A app usa a versão com IndexedDB (ver main.tsx).
export function criarServicoTesouroProvisorio(obrasConhecidas: ReadonlySet<string>): ServicoTesouro {
  const validacoes = new Map<string, Validacao>();

  return {
    lerCodigoQr: (texto) => readQrCode(texto, obrasConhecidas),
    async registarValidacao(obraId) {
      if (validacoes.has(obraId)) return false;
      validacoes.set(obraId, { obraId, data: new Date().toISOString() });
      return true;
    },
    async listarValidacoes() {
      return [...validacoes.values()];
    },
  };
}
