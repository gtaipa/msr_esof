# Dívida técnica

Estado a 30/12/2026. A classificação segue o quadrante de Fowler (sessão 13).

## Dívida que existe no código

| # | Dívida | Tipo | Consequência | Como pagar |
| --- | --- | --- | --- | --- |
| DT-01 | 6 das 8 obras da app são dados de exemplo | Prudente e deliberada | A app não pode ser usada por visitantes | Substituir pelas obras reais em `acervo.ts` |
| DT-02 | QR Codes sem assinatura digital | Prudente e deliberada | Podem ser escritos à mão | Assinar os códigos no servidor |
| DT-03 | Progresso guardado só no telemóvel, sem sincronização | Prudente e deliberada | Perde-se ao trocar de telemóvel | Sincronizar com o servidor |
| DT-04 | Índice de pesquisa da IA em memória, sem base de dados vetorial | Prudente e deliberada | É recriado a cada arranque | Usar FAISS ou base de dados vetorial se o corpus crescer |
| DT-05 | Limiar do modo Gemini por calibrar | Prudente e deliberada | Pode recusar perguntas válidas ou aceitar perguntas fora do tema | Testar com [as perguntas de teste](PERGUNTAS_IA.md) |
| DT-06 | Cobertura mínima do backend em 70% (o RNF-05 pede 80%) | Prudente e deliberada | Menos garantias nos testes | Subir o limite no `pom.xml` |
| DT-07 | Spring Boot 3.2.0, sem suporte gratuito | Imprudente e inadvertida | Sem correções de segurança | Atualizar a versão |
| DT-08 | Logs sem formato JSON; mensagens INFO da IA não aparecem | Imprudente e inadvertida | Difícil diagnosticar problemas | Configurar o *logging* |
| DT-09 | Sem beacons Bluetooth; o código escrito à mão serve para os simular | Prudente e deliberada | Não há deteção automática da obra | Integrar beacons |

## Funcionalidades por fazer

Não são dívida técnica, são requisitos do enunciado que ainda faltam:

- Endpoint de roteiros na API, com as três camadas.
- Padrões Strategy, Observer e Factory Method nos roteiros, na afluência e nos desafios.
- Módulo D (afluência).
- Pistas, conteúdos multimédia e descontos na caça ao tesouro.
- Autenticação com JWT.
- Modo de alto contraste.
- Medição dos tempos de resposta (RNF-01).
- Análise com SonarQube.
