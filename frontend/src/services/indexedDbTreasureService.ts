import type { ServicoTesouro, Validacao } from './tesouro';
import { readQrCode } from './qr';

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

  return {
    // A validação do código está em qr.ts.
    lerCodigoQr: (text) => readQrCode(text, knownWorks),

    // Guarda a obra. Devolve false se ela já tinha sido validada.
    async registarValidacao(obraId) {
      const db = await database;
      // add é atómico e a chave obraId é única, mesmo entre separadores.
      return new Promise<boolean>((resolve, reject) => {
        const store = getStore(db, 'readwrite');
        const transaction = store.transaction;
        transaction.oncomplete = () => resolve(true);
        transaction.onabort = () => {
          if (transaction.error?.name === 'ConstraintError') resolve(false);
          else reject(transaction.error);
        };
        store.add({ obraId, data: new Date().toISOString() });
      });
    },

    // Lê todas as obras já validadas.
    async listarValidacoes() {
      const db = await database;
      return waitFor<Validacao[]>(getStore(db, 'readonly').getAll());
    },
  };
}
