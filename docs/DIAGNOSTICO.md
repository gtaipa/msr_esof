# Diagnóstico de Bugs (Marco M4)

Dois problemas reais da caça ao tesouro, analisados com os 5 passos do método científico: observar, formular uma hipótese, testar a hipótese, corrigir e fazer a regressão.

**Sobre os logs:** a validação dos QR Codes e o progresso ficam no telemóvel e o projeto ainda não tem logs estruturados. Por isso a evidência é a saída dos testes.

A reprodução foi feita a 30/12/2026 com o código anterior às correções (`tesouroProvisorio.ts` no commit `c60b1e4`).

---

## Bug 1: um QR Code com texto a mais era aceite

### 1. Observação
O código `MNSR:OBRA:o1:xyz` não respeita o formato `MNSR:OBRA:<id>`, mas era aceite como se fosse a obra `o1`.

### 2. Hipótese
A validação separa o texto pelos `:` e só lê as três primeiras partes. O que vem depois é ignorado.

### 3. Experiência
Um teste que passa este código à validação antiga e espera uma rejeição:

```ts
expect(servico.lerCodigoQr('MNSR:OBRA:o1:xyz')).toEqual({ valido: false, motivo: 'formato' });
```

Saída com o código antigo (o teste falha, o que confirma a hipótese):

```
AssertionError: expected { valido: true, obraId: 'o1' } to deeply equal { valido: false, motivo: 'formato' }
```

### 4. Causa raiz e correção
Causa: `const [prefixo, tipo, id] = texto.trim().split(':');` descartava a quarta parte.

Correção em `frontend/src/services/qr.ts`: o texto tem de começar por `MNSR:OBRA:` e o que sobra é o id, que não pode estar vazio nem ter outro `:`.

Commit da correção: [`50f242c`](https://github.com/gtaipa/msr_esof/commit/50f242c)

### 5. Regressão
O teste `cenário 2: rejeita um código com texto a mais`, em `qr.test.ts` (commit [`e0adcef`](https://github.com/gtaipa/msr_esof/commit/e0adcef)), passa com o código corrigido.

---

## Bug 2: o progresso perdia-se ao recarregar a app

### 1. Observação
Depois de validar uma obra e recarregar a página, a caça ao tesouro voltava a zero. Isto falha o cenário 2 da US-08. A versão usada era provisória e o próprio código avisava desta limitação.

### 2. Hipótese
O progresso é guardado numa variável em memória, que é criada de novo sempre que a página carrega.

### 3. Experiência
Um teste que valida uma obra, cria um serviço novo (o mesmo que recarregar) e espera encontrar a obra:

```ts
await criarServicoTesouroProvisorio(obras).registarValidacao('o1');
const depoisDeRecarregar = criarServicoTesouroProvisorio(obras);
expect(await depoisDeRecarregar.listarValidacoes()).toHaveLength(1);
```

Saída com o código antigo:

```
AssertionError: expected [] to have a length of 1 but got +0
```

### 4. Causa raiz e correção
Causa: `const validacoes = new Map()` só existe enquanto a página está aberta.

Correção: o progresso passa a ser guardado em IndexedDB (`indexedDbTreasureService.ts`, [ADR-02](adr/adr_02_bd_local_indexeddb.md)), que fica no telemóvel.

Commit da correção: [`2a76664`](https://github.com/gtaipa/msr_esof/commit/2a76664)

### 5. Regressão
O teste `mantém o progresso depois de recarregar a app (RNF-02)`, em `indexedDbTreasureService.test.ts`, passa. Depois das duas correções passam os 46 testes do frontend (`npm test`).
