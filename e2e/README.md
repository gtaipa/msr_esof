# MNSR Digital · Testes de navegação e roteiros

O Cucumber executa os cenários em português com Playwright e TypeScript. Cada cenário começa com um contexto Chromium novo, sem progresso anterior. Os perfis usam Desktop Chrome e Pixel 7 emulado. A execução é local e não altera o GitHub Actions.

## Primeira execução

Na raiz do repositório, com Node.js 22.19 ou superior da série 22 e npm instalado, executar

```bash
npm ci --prefix frontend
cd e2e
npm install
npx playwright install chromium
npm run check
npm test
```

O primeiro `npm install` cria o lockfile do E2E. Depois de o guardar no repositório, usar `npm ci` em instalações limpas. O comando `check` compila o TypeScript e faz um ensaio do Cucumber sem abrir o navegador. O comando `npm test` compila os testes e o frontend, executa o perfil desktop e, se passar, o Android.

## Executar um perfil ou conjunto de cenários

Dentro de `e2e`, voltar a compilar após alterar o TypeScript ou a aplicação.

```bash
npm run build
npm run desktop -- --tags "@navegacao"
npm run android -- --tags "@roteiros"
npm run desktop -- --tags "@US-01.2"
```

Abrir `reports/desktop.html` ou `reports/android.html` no navegador. Uma falha com a página disponível inclui uma captura de ecrã no relatório. Cada execução substitui o relatório do respetivo perfil. Os relatórios ficam fora do Git.

## Cobertura prevista

| Ficheiro | Casos por perfil | Verificações |
|---|---:|---|
| [navegacao.feature](features/navegacao.feature) | 4 | Missão inicial, dois atalhos e percurso pelos quatro separadores |
| [roteiros.feature](features/roteiros.feature) | 17 | Opções iniciais, três sucessos simulados, nove combinações locais, HTTP 503, lista vazia, alteração de opções e HTTP 200 incompleto |

Os 21 casos correspondem a 42 execuções nos dois perfis. Os exemplos de geração local usam os identificadores e tempos do catálogo de demonstração. Ao alterar o catálogo, rever a tabela e os títulos esperados em `src/fixtures/routes.ts`.

## Isolamento e estrutura

O Playwright responde aos pedidos de `https://mnsr.test` com os ficheiros reais de `frontend/dist`. A origem é virtual. Não é preciso iniciar Vite, Java ou Python. Usar a configuração padrão do frontend sem definir `VITE_API_URL`. O serviço simulado interceta o POST de roteiros e os testes verificam o corpo enviado. Pedidos inesperados falham o cenário.

O modo de falha de rede interrompe apenas o pedido da API. O gerador local é o da aplicação. O service worker fica bloqueado para evitar interferência na interceção de pedidos. Estes casos não comprovam a integração com Java, o arranque offline da PWA ou o funcionamento num telemóvel físico.

- `features/` descreve o comportamento esperado.
- `src/steps/` liga os passos aos métodos das páginas em `src/pages/`.
- `src/hooks/` gere o navegador, o contexto e as capturas.
- `src/helpers/network.ts` controla os pedidos e `src/fixtures/` contém os dados de teste.
