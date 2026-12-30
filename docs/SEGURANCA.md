# Análise de segurança (M5)

Análise feita ao código do repositório em 30/12/2026. A app ainda não está publicada num servidor.

## 1. Ativos críticos

| Ativo | Porque importa | Onde está |
| --- | --- | --- |
| A1. Chave da API do assistente (Gemini) | Se for roubada, alguém gasta a nossa quota ou dinheiro | Variável de ambiente `GEMINI_API_KEY`, só no serviço `ia/` |
| A2. Validador de QR Codes e recompensas | Permite dizer que se viu uma obra sem a ver | `frontend/src/services/qr.ts` e IndexedDB |
| A3. Registos de visitantes e afluência | São dados pessoais (RGPD) | A app ainda não recolhe afluência |
| A4. Dependências (npm, pip, Maven) | Uma biblioteca vulnerável compromete a app | `package.json`, `requirements.txt`, `pom.xml` |

## 2. OWASP Top 10:2025

Usamos a numeração oficial. O texto de apoio da sessão 10 numera de outra forma as falhas criptográficas (lá é A02) e os componentes desatualizados (lá é A06).

| Categoria | Aplica-se? | O que está feito | O que falta |
| --- | --- | --- | --- |
| A01 Controlo de acesso | Pouco: não há contas nem rotas privadas | Só existem `GET /health` e `POST /api/ia/chat`, públicos de propósito | Autenticação se houver área do museu |
| A02 Configuração insegura | Sim | Não abrimos o CORS; `.env` fora do Git | Desligar `/docs` do FastAPI em produção (hoje está aberto) |
| A03 Cadeia de fornecimento | Sim | `package-lock.json`, versões fixas no `requirements.txt`, `npm audit` e `pip-audit` no CI, Dependabot | Auditar o Maven; atualizar o Spring Boot (ver secção 5) |
| A04 Falhas criptográficas | Sim, quando for publicada | Não há passwords nem dados sensíveis guardados | HTTPS no servidor; assinar os QR Codes |
| A05 Injeção | Sim | O React escapa o texto; a API valida o tamanho (1 a 500) e a faixa etária; instruções contra *prompt injection* | A pergunta vai para o *prompt* sem filtrar as etiquetas |
| A06 Desenho inseguro | Sim | Sem registo, dados mínimos, o assistente não responde sem excertos relevantes | QR Codes assinados e limite de pedidos |
| A07 Falhas de autenticação | Não: não há autenticação | — | A rever se houver *login* |
| A08 Integridade de software e dados | Sim | O CI corre em cada Pull Request | A página `backend/.../static/index.html` carrega *scripts* de CDN sem verificação de integridade |
| A09 Registo e alertas | Sim | O texto das perguntas não é registado | Não há alertas; as mensagens INFO do `ia/` não aparecem (ver [OPERACAO.md](OPERACAO.md)) |
| A10 Tratamento de erros | Sim | Erros do modelo dão 503 com mensagem simples; o chat avisa quando não há rede | No modo `gemini`, uma falha ao gerar *embeddings* dá erro 500 |

## 3. STRIDE Light

| Ameaça | Ativo | Exemplo | Mitigação feita | O que falta |
| --- | --- | --- | --- | --- |
| **S**poofing (falsificar identidade) | A2 | Alguém escreve `MNSR:OBRA:o1` em casa e conta a obra como visitada | Só são aceites o formato certo e obras que existem | Assinatura digital nos QR Codes |
| **T**ampering (adulterar dados) | A2 | Editar o IndexedDB para completar desafios | Só afeta o próprio telemóvel e ainda não há recompensas reais | Validar no servidor antes de dar descontos |
| **R**epudiation (negar ações) | A2 | Um visitante diz que completou um desafio e não há como confirmar | A data de cada validação fica no telemóvel | Registo no servidor quando houver recompensas |
| **I**nformation disclosure (fuga) | A1 | A chave do Gemini vai parar ao Git ou ao *browser* | Chave só no servidor; `.env` no `.gitignore`; gitleaks no CI | Verificação com gitleaks antes de cada commit |
| **I**nformation disclosure (fuga) | A3 | O registo de acessos do servidor guarda o IP do visitante | Não se regista o texto das perguntas | Desligar ou limitar o registo de acessos do `uvicorn` |
| **D**enial of service (negar serviço) | A1 | Muitos pedidos ao chat gastam a quota da API | Perguntas até 500 caracteres; respostas limitadas; sem excertos não se chama o modelo | Limite de pedidos por utilizador |
| **E**levation of privilege (ganhar permissões) | A4 | Uma dependência comprometida executa código no servidor ou no CI | *Lockfile*, auditorias, Dependabot; o CI só tem permissão de leitura do código | Auditar o Maven |

**Sobre os QR Codes:** um segredo guardado na app não é secreto. Como a validação tem de funcionar sem rede, a solução é o servidor assinar os códigos com uma chave privada e a app confirmar com a chave pública.

## 4. Dados de crianças (RNF-03)

- A app **não** pede nem guarda nome, idade exata, localização ou contactos. Não há contas.
- No telemóvel ficam só o id da obra e a data de cada validação.
- A faixa etária (criança, jovem ou adulto) é escolhida no chat, enviada com a pergunta e não é guardada. Não identifica ninguém.
- A câmara é usada só para ler o QR Code. A app não guarda imagens.

Riscos que ficam:

- A criança pode escrever o nome na pergunta. No modo `gemini` a pergunta é enviada à Google. Falta um aviso no chat.
- O `uvicorn` regista o IP de quem faz pedidos, e o IP é um dado pessoal.

## 5. Auditoria de dependências (30/12/2026)

| Componente | Ferramenta | Resultado |
| --- | --- | --- |
| Frontend | `npm audit` | 0 High/Critical; 4 Moderate, todas vindas do `vite-plugin-pwa` (ferramenta de *build*) |
| Frontend, só o que vai para a app | `npm audit --omit=dev` | 0 vulnerabilidades |
| Assistente de IA | `pip-audit -r requirements.txt` | Nenhuma vulnerabilidade conhecida |
| Backend | — | **Não auditado** |

- As 4 Moderate ficam registadas: a única correção que o `npm` propõe é voltar a uma versão anterior (1.1.0) do `vite-plugin-pwa`.
- O backend usa Spring Boot **3.2.0**. A série 3.2 [deixou de ter correções gratuitas](https://spring.io/blog/2024/11/21/spring-boot-3-2-12-available-now) em novembro de 2024. Deve ser atualizada para uma versão com suporte.
- Por isso **não podemos afirmar** que o projeto todo está sem vulnerabilidades High/Critical.

## 6. Segredos

- `.env` está no `.gitignore`; só os `.env.example` estão no Git, sem chaves.
- O CI corre o gitleaks sobre o histórico completo.
- Se uma chave for parar ao Git: primeiro revogá-la e criar outra. Apagar o ficheiro num commit novo não a remove do histórico.

## 7. Por fazer, por prioridade

1. Atualizar o Spring Boot e auditar as dependências Java no CI.
2. Limite de pedidos no chat.
3. Tratar a falha dos *embeddings* e fechar `/docs` em produção.
4. Aviso no chat para não escrever dados pessoais; rever o registo de IPs.
5. Assinar os QR Codes antes de existirem recompensas reais.
