import 'fake-indexeddb/auto'; // "fake": os testes não têm IndexedDB, por isso usam uma versão simulada
import { IDBFactory } from 'fake-indexeddb';
import { createIndexedDbTreasureService } from './indexedDbTreasureService';

const works = new Set(['o1', 'o2']);

describe('US-02: progresso da caça ao tesouro em IndexedDB', () => {
  // Cada teste começa com uma base de dados vazia.
  beforeEach(() => {
    globalThis.indexedDB = new IDBFactory();
  });

  it('começa sem validações', async () => {
    const service = createIndexedDbTreasureService(works);
    expect(await service.listarValidacoes()).toEqual([]);
  });

  it('cenário 1: regista a obra validada, só com o id e a data', async () => {
    const service = createIndexedDbTreasureService(works);
    expect(await service.registarValidacao('o1')).toBe(true);

    const [saved] = await service.listarValidacoes();
    expect(Object.keys(saved).sort()).toEqual(['data', 'obraId']);
    expect(saved.obraId).toBe('o1');
  });

  it('cenário 3: uma obra já validada não conta duas vezes', async () => {
    const service = createIndexedDbTreasureService(works);
    await service.registarValidacao('o1');

    expect(await service.registarValidacao('o1')).toBe(false);
    expect(await service.listarValidacoes()).toHaveLength(1);
  });

  it('aceita só uma de duas leituras simultâneas da mesma obra', async () => {
    const first = createIndexedDbTreasureService(works);
    const second = createIndexedDbTreasureService(works);
    const results = await Promise.all([first.registarValidacao('o1'), second.registarValidacao('o1')]);
    expect(results.sort()).toEqual([false, true]);
    expect(await first.listarValidacoes()).toHaveLength(1);
  });

  it('mantém o progresso depois de recarregar a app (RNF-02)', async () => {
    await createIndexedDbTreasureService(works).registarValidacao('o2');

    // Um serviço novo é o mesmo que abrir a app outra vez.
    const reopened = createIndexedDbTreasureService(works);
    expect(await reopened.listarValidacoes()).toHaveLength(1);
  });

  it('lê o QR Code com a validação do museu', () => {
    const service = createIndexedDbTreasureService(works);
    expect(service.lerCodigoQr('MNSR:OBRA:o1')).toEqual({ valido: true, obraId: 'o1' });
  });
});
