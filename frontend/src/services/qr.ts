import type { ResultadoLeitura } from './tesouro';

// Validação dos QR Codes (RF-05, US-02). Não precisa de rede (RNF-02).
// Formato combinado: MNSR:OBRA:<id>
const QR_PREFIX = 'MNSR:OBRA:';

export function readQrCode(text: string, knownWorks: ReadonlySet<string>): ResultadoLeitura {
  const code = text.trim();
  const workId = code.slice(QR_PREFIX.length); // o que vem depois do prefixo

  // 1. Tem de começar pelo prefixo e trazer um id, sem mais ":" à frente.
  if (!code.startsWith(QR_PREFIX) || workId === '' || workId.includes(':')) {
    return { valido: false, motivo: 'formato' };
  }

  // 2. A obra tem de existir no acervo.
  if (!knownWorks.has(workId)) {
    return { valido: false, motivo: 'desconhecido' };
  }

  return { valido: true, obraId: workId };
}
