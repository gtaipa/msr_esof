# MNSR Digital · Testes E2E

O Cucumber executa os cenários em português com Playwright e TypeScript. Cada cenário começa com um contexto Chromium novo, sem progresso anterior. Os perfis usam Desktop Chrome e Pixel 7 emulado. A execução é local e não altera o GitHub Actions.

## Primeira execução

Na raiz do repositório, com Node.js 22.19 ou superior da série 22 e npm instalado, executar

```bash
npm ci --prefix frontend
cd e2e
npm ci
npx playwright install chromium
npm run check
npm test
```

O comando `check` compila o TypeScript e faz um ensaio do Cucumber sem abrir o navegador. O comando `npm test` compila os testes e o frontend, executa o perfil desktop e, se passar, o Android.

## Executar um perfil ou conjunto de cenários

Dentro de `e2e`, voltar a compilar após alterar o TypeScript ou a aplicação.

```bash
npm run build
npm run desktop -- --tags "@navegacao"
npm run android -- --tags "@roteiros"
npm run desktop -- --tags "@US-01.2"
npm run desktop -- --tags "@tesouro or @medalhas"
npm run android -- --tags "@camara"
npm run desktop -- --tags "@pwa"
npm run android -- --tags "@pwa"
npm run desktop -- --tags "@chat"
npm run android -- --tags "@chat"
npm run desktop -- --tags "@acessibilidade"
npm run android -- --tags "@acessibilidade"
```

Abrir `reports/desktop.html` ou `reports/android.html` no navegador. Uma falha com a página disponível inclui uma captura de ecrã no relatório. Cada execução substitui o relatório do respetivo perfil. Os relatórios ficam fora do Git.

## Cobertura

| Ficheiro | Casos por perfil | Verificações |
|---|---:|---|
| [navegacao.feature](features/navegacao.feature) | 4 | Missão inicial, dois atalhos e percurso pelos quatro separadores |
| [roteiros.feature](features/roteiros.feature) | 17 | Opções iniciais, três sucessos simulados, nove combinações locais, HTTP 503, lista vazia, alteração de opções e HTTP 200 incompleto |
| [tesouro.feature](features/tesouro.feature) | 10 | Entrada manual, códigos inválidos, repetição, recarga, dois separadores, QR por vídeo e acesso recusado |
| [medalhas.feature](features/medalhas.feature) | 5 | Totais de pontos, limites de atribuição, medalhas bloqueadas e contagem na página inicial |
| [offline.feature](features/offline.feature) | 5 | Arranque, navegação, mapa, QR, rejeições, progresso após fechar e reabrir e regresso da rede |
| [chat.feature](features/chat.feature) | 14 | Campos e validação, três faixas, conversa com várias fontes e sem informação, limite, espera, seis falhas com recuperação e utilização offline |
| [acessibilidade.feature](features/acessibilidade.feature) | 7 | Teclado, nomes acessíveis, largura da página e dimensões dos botões e ligações |

Os 62 casos correspondem a 124 execuções nos dois perfis. Os exemplos de geração local usam os identificadores e tempos do catálogo de demonstração. Ao alterar o catálogo, rever a tabela e os títulos esperados em `src/fixtures/routes.ts`.

## Isolamento e estrutura

O Playwright responde aos pedidos de `https://mnsr.test` com os ficheiros reais de `frontend/dist`. A origem é virtual. Não é preciso iniciar Vite, Java ou Python. Usar a configuração padrão do frontend sem definir `VITE_API_URL`. Os serviços simulados intercetam os POST de roteiros e chat. Os testes verificam os pedidos enviados. Pedidos inesperados falham o cenário.

Fora de `@pwa`, o service worker fica bloqueado. Em `roteiros.feature`, o modo de falha de rede interrompe apenas a chamada à API. O gerador local é o da aplicação.

- `features/` descreve o comportamento esperado.
- `src/steps/` liga os passos aos métodos das páginas em `src/pages/`.
- `src/hooks/` gere o navegador, o contexto e as capturas.
- `src/helpers/network.ts` controla os pedidos e `src/fixtures/` contém os dados de teste.


## Câmara e armazenamento

O teste alimenta a câmara simulada com a imagem `src/fixtures/o1.png` (MNSR:OBRA:o1). A biblioteca html5-qrcode descodifica a imagem. Outro caso simula a recusa da permissão e usa o campo manual. A validação num aparelho físico continua pendente.

O IndexedDB do Chromium é real. Dois separadores partilham o mesmo contexto no teste de concorrência. O teste unitário do serviço força duas gravações em paralelo e exige exatamente um sucesso. As medalhas são verificadas após cada quantidade de obras de 1 a 5, incluindo os intervalos sem recompensa nova.

## PWA e rede

A etiqueta `@pwa` seleciona seis casos por perfil, os cinco de `offline.feature` e o caso `@US-04.3` de `@chat`. Também podem ser filtrados por `@RNF-02` ou `@US-08.1`. O cenário `@US-08.2` fecha a página e abre outra no mesmo contexto, preservando o IndexedDB.

Na primeira visita online verifica-se o controlo pelo `sw.js` do build e a presença de respostas válidas em Cache Storage para HTML, ficheiros de `assets/`, registo, ícone e manifesto. Depois, `setOffline(true)` corta a rede e o intercetor bloqueia qualquer resposta simulada, mesmo com a API configurada para sucesso. Os testes conferem `navigator.onLine` e a origem das respostas de documento, scripts e estilos com `fromServiceWorker()`. Cada contexto novo isola cache, registos e progresso.

Ao recuperar a ligação, voltam a funcionar os pedidos simulados e mantém-se o progresso local. A sincronização com o servidor (US-08.3, DT-03) continua por implementar.

## Assistente

Os 14 casos `@chat` usam fixtures locais e verificam a interface e o contrato de `POST /api/ia/chat`, incluindo o JSON com `pergunta` e `faixaEtaria`. A etiqueta `@US-05` cobre a seleção e apresentação por faixa. Uma promessa controlada mantém a resposta pendente durante a tentativa de segundo envio. O cenário offline conta pedidos no contexto antes do bloqueio dos mocks.

O cliente assumia que qualquer JSON recebido com sucesso tinha a forma esperada e atribuía erros de sintaxe à rede. Agora valida `resposta`, `encontrou` e `fontes` e mostra indisponibilidade para JSON inválido ou incompleto. O teste envia uma nova pergunta com sucesso após cada tipo de falha.

Não são necessárias chaves ou modelos externos. A suite não mede a precisão factual, a ausência de alucinações, a adequação real da linguagem, o desempenho sob carga ou a integração com os servidores Java e Python.

## Acessibilidade

A etiqueta `@teclado` seleciona quatro casos de navegação, escolha de roteiro e envio com Enter no tesouro e no chat. Nos quatro ecrãs iniciais, os outros três casos verificam os nomes acessíveis dos controlos, a ausência de deslocamento horizontal da página e o mínimo de 48 × 48 píxeis CSS para botões e ligações. A US-09 continua parcial. Faltam testes com um leitor de ecrã real e do modo de alto contraste.
