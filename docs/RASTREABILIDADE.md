# Matriz de Rastreabilidade (Marco M3)

Liga cada requisito à User Story, a cada critério BDD e ao teste que o verifica.
Os cenários estão descritos no [backlog](backlog_e_user_stories.md).

**Estado:** ✅ verificado por um teste · 🟡 verificado só em parte · ❌ sem teste.

## Requisitos → User Stories

| Requisito | User Stories |
| :-- | :-- |
| RF-01 a RF-04 (Módulo A: roteiros) | US-01 |
| RF-05 a RF-08 (Módulo B: caça ao tesouro) | US-02, US-03 |
| RF-09 a RF-12 (Módulo C: assistente de IA) | US-04, US-05 |
| RF-13 a RF-15 (Módulo D: afluência) | US-06, US-07 |
| RNF-01 (desempenho) | US-01, US-04 |
| RNF-02 (offline) | US-02, US-08 |
| RNF-03 (RGPD e menores) | US-10 |
| RNF-04 (acessibilidade) | US-09 |
| RNF-05 (testes e análise estática) | Definition of Done |

## User Stories → Cenários BDD → Testes

| Cenário | Teste que o verifica | Estado |
| :-- | :-- | :--: |
| US-01.1 Gerar roteiro com sucesso | `roteiroLocal.test.ts` (tema e tempo máximo), `MapaSalas.test.tsx` (salas) | 🟡 falta a API |
| US-01.2 Roteiro sem ligação à API | `api.test.ts` "gera localmente quando não há rede", `App.test.tsx` "gera um roteiro offline..." | ✅ |
| US-02.1 QR válido offline | `qr.test.ts` "cenário 1", `indexedDbTreasureService.test.ts` "cenário 1", `App.test.tsx` "valida uma obra..." | ✅ |
| US-02.2 QR inválido ou desconhecido | `qr.test.ts` "cenário 2" (4 testes), `App.test.tsx` "mostra erro para códigos inválidos..." | ✅ |
| US-02.3 Obra já validada | `indexedDbTreasureService.test.ts` "cenário 3", `App.test.tsx` "avisa quando a obra já tinha sido encontrada" | ✅ |
| US-03.1 Medalha ao atingir o número de obras | `medalhas.test.ts` "com 3 obras ganha..." | ✅ |
| US-03.2 Desconto ao conquistar medalha | por implementar | ❌ |
| US-04.1 Pergunta com resposta | `test_anti_alucinacao.py` `test_responde_com_factos_do_corpus`, `App.test.tsx` "mostra a pergunta, a resposta e a fonte" | ✅ |
| US-04.2 Pergunta sem informação | `test_anti_alucinacao.py` `test_diz_que_nao_sabe_em_vez_de_inventar`, `test_rag.py` `test_pergunta_fora_do_corpus_nao_chama_o_modelo` | ✅ |
| US-04.3 Sem ligação à internet | `chat.feature` (zero pedidos e recuperação), `chat.test.ts` "não faz pedido quando o telemóvel está offline" | ✅ |
| US-05.1 Resposta para crianças | `test_rag.py` `test_instrucoes_adaptam_se_a_faixa_etaria` (verifica as instruções, não o texto) | 🟡 |
| US-05.2 Mesmos factos para adultos | `test_rag.py` `test_instrucoes_adaptam_se_a_faixa_etaria` | 🟡 |
| US-06.1 Mostrar a afluência | por implementar | ❌ |
| US-06.2 Sala sem dados recentes | por implementar | ❌ |
| US-07.1 Sugerir sala alternativa | por implementar | ❌ |
| US-07.2 Notificações desativadas | por implementar | ❌ |
| US-08.1 Usar a app sem ligação | [offline.feature](../e2e/features/offline.feature) com service worker real, mapa e QR | ✅ |
| US-08.2 Progresso mantido ao recarregar | `offline.feature` (reabertura sem rede), `indexedDbTreasureService.test.ts` "mantém o progresso..." | ✅ |
| US-08.3 Sincronizar ao recuperar a ligação | por implementar | ❌ |
| US-09.1 Alto contraste | por implementar | ❌ |
| US-09.2 Áreas de toque e leitor de ecrã | `acessibilidade.feature` verifica dimensões e nomes acessíveis. Falta validar com leitor de ecrã | 🟡 |
| US-10.1 Sem dados pessoais | `indexedDbTreasureService.test.ts` "só com o id e a data" | ✅ |
| US-10.2 Segredos fora do cliente | job `gitleaks` no CI (só verifica o histórico Git) | 🟡 |

## Outros
| Funcionalidade | Teste | Estado |
| :-- | :-- | :--: |
| `GET /health` (M4) | `HealthControllerTest.java` | ✅ |

## Testes E2E locais · lotes 1 a 6

A suite tem 62 cenários (408 passos) em cada perfil (Chromium desktop e Pixel 7 emulado). Consultar o [guia de execução](../e2e/README.md).

| Ligação | Cenários | Evidência por perfil |
|---|---|---|
| Navegação transversal | [@navegacao](../e2e/features/navegacao.feature) | 4 casos de missão, atalhos, URL, conteúdo e separador ativo |
| RF-01 a RF-04 · US-01.1 | [@roteiros](../e2e/features/roteiros.feature) | Seleção inicial, pedidos por tema, lista, tempos, ordem do mapa, ausência de obras e substituição do resultado. A API é simulada |
| US-01.2 · RNF-02 parcial | [@US-01.2](../e2e/features/roteiros.feature) | 9 combinações com falha de rede. Também há cenários de HTTP 503 e resposta incompleta em @roteiros. O arranque offline é testado em `offline.feature` |
| Robustez de US-01 | [api.test.ts](../frontend/src/services/api.test.ts) | Vitest verificou uma resposta válida e três respostas HTTP 200 incompletas |
| US-02.1 e US-02.2 | [@tesouro](../e2e/features/tesouro.feature) | Código escrito, QR descodificado por vídeo simulado, câmara recusada, espaços, códigos inválidos e obra desconhecida |
| US-02.3 e US-08.2 | [@tesouro](../e2e/features/tesouro.feature) e [Vitest](../frontend/src/services/indexedDbTreasureService.test.ts) | Recarga e duplicação em dois separadores. Apenas uma validação aceite |
| US-03.1 | [@medalhas](../e2e/features/medalhas.feature) | 5 exemplos com 50, 80, 100, 120 e 150 pontos. Atribuição na 1.ª, 3.ª e 5.ª obras e progresso no início |
| US-08.1 · RNF-02 · US-01.2 · US-02 | [@pwa](../e2e/features/offline.feature) | Primeira visita online, cache do build, recarga sem rede, navegação, roteiro e mapa locais, QR por vídeo e rejeição de códigos inválidos ou repetidos |
| US-08.2 · US-03.1 | [@US-08.2](../e2e/features/offline.feature) | Mantém três obras, 100 pontos e duas medalhas após reabertura e regresso da rede. US-08.3 continua por implementar |
| RF-09 a RF-12 · US-04.1 e US-04.2 | [@chat](../e2e/features/chat.feature) | Contrato HTTP, conversa, fontes múltiplas e ausência de informação simulada. Validações, espera, erros e recuperação. A qualidade factual do modelo fica fora desta prova |
| US-04.3 | [@chat e @pwa](../e2e/features/chat.feature) | Aviso sem pedido offline e envio após recuperar a ligação. Este caso conta uma única vez |
| US-05.1 e US-05.2 · parcial | [@US-05](../e2e/features/chat.feature) | Criança, Jovem e Adulto no pedido e resposta simulada correspondente. Não avalia a adaptação do texto pelo modelo |
| Robustez de US-04 | [chat.test.ts](../frontend/src/services/chat.test.ts) | Sete regressões para JSON inválido, nulo, incompleto ou com tipos incorretos |
| US-09 · RNF-04 parcial | [@acessibilidade](../e2e/features/acessibilidade.feature) | 4 casos de teclado e 3 verificações nos quatro ecrãs iniciais (nomes acessíveis, largura da página e botões e ligações de pelo menos 48 × 48 px) |
