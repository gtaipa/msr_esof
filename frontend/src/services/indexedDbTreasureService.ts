import type { ServicoTesouro, Validacao } from './tesouro';
import { criarServicoTesouroProvisorio } from './tesouroProvisorio';

// Caça ao tesouro com IndexedDB (ADR-02): o progresso fica no telemóvel,
// funciona sem rede e só guarda o id da obra e a data (RNF-03).

// Abre a base de dados. Na primeira vez cria a "tabela" validacoes, com o obraId como chave.
function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('mnsr', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('validacoes', { keyPath: 'obraId' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// O IndexedDB responde por eventos. Esta função espera pela resposta, para podermos usar await.
function waitFor<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Acesso à "tabela", para ler ('readonly') ou escrever ('readwrite').
function getStore(db: IDBDatabase, mode: IDBTransactionMode): IDBObjectStore {
  return db.transaction('validacoes', mode).objectStore('validacoes');
}

export function createIndexedDbTreasureService(knownWorks: ReadonlySet<string>): ServicoTesouro {
  // A base de dados é aberta uma vez e reutilizada.
  const database = openDatabase();
  // A leitura do QR Code continua a ser a da versão provisória.
  const provisional = criarServicoTesouroProvisorio(knownWorks);

  return {
    lerCodigoQr: provisional.lerCodigoQr,

    // Guarda a obra. Devolve false se ela já tinha sido validada.
    async registarValidacao(obraId) {
      const db = await database;
      const saved = await waitFor(getStore(db, 'readonly').get(obraId));
      if (saved) return false;

      await waitFor(getStore(db, 'readwrite').put({ obraId, data: new Date().toISOString() }));
      return true;
    },

    // Lê todas as obras já validadas.
    async listarValidacoes() {
      const db = await database;
      return waitFor<Validacao[]>(getStore(db, 'readonly').getAll());
    },
  };
}
