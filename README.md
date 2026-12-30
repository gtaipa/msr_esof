# App MNSR Digital

Guia digital para o **Museu Nacional Soares dos Reis** (Porto), desenvolvido pela nossa equipa na unidade curricular de Engenharia de Software (ESOF), Universidade Fernando Pessoa.

> **Estado atual:** marcos M0, M1 e M2 concluídos (falta o Kanban); M3 a M6 em curso. Ver [Estado do projeto](#5-estado-do-projeto) e [Como correr](#9-como-correr).

## Visão do Produto

Para **os visitantes do Museu Nacional Soares dos Reis (com foco em jovens, estudantes e famílias)**, que **procuram uma experiência cultural mais interativa, autónoma e envolvente**, a **App MNSR Digital** é uma **aplicação móvel gamificada e inteligente** que **transforma a visita tradicional numa jornada de descoberta dinâmica**.

Ao contrário dos **audioguias tradicionais ou mapas em papel**, o nosso produto **oferece roteiros à medida do tempo e do tema escolhidos, um assistente de IA sobre as obras e uma caça ao tesouro com QR Codes, com os roteiros e a caça ao tesouro a funcionar mesmo nas zonas do museu sem internet**.

## Índice
1. [Contexto e problema](#1-contexto-e-problema)
2. [Objetivos e KPIs](#2-objetivos-e-kpis)
3. [A solução: 4 módulos](#3-a-solução-4-módulos)
4. [Arquitetura e modelação](#4-arquitetura-e-modelação)
5. [Estado do projeto](#5-estado-do-projeto)
6. [Gestão do projeto](#6-gestão-do-projeto)
7. [Governação de IA](#7-governação-de-ia)
8. [Stack tecnológica](#8-stack-tecnológica)
9. [Como correr](#9-como-correr)
10. [Estrutura do repositório](#10-estrutura-do-repositório)
11. [Equipa](#11-equipa)

## 1. Contexto e problema
O MNSR, no Palácio dos Carrancas, retém apenas **7,1%** do fluxo turístico de referência do Porto (cerca de 85.000 visitantes por ano). O público é envelhecido (62% são seniores em excursões), as visitas são curtas (42 minutos em média) e há sobrelotação das salas entre as 11h e as 15h. A App MNSR Digital transforma a visita numa experiência interativa e gamificada, que funciona mesmo sem rede dentro do palácio.

## 2. Objetivos e KPIs

| Indicador | Hoje | Meta |
| --- | --- | --- |
| Jovens e famílias (menos de 25 anos) | 27% | mínimo de 45% |
| Tempo médio de visita | 42 min | 65 min |
| Retorno anual de residentes do Porto | menos de 5% | 18% |
| Visitantes entre as 11h e as 15h | 70% | máximo de 45% |

## 3. A solução: 4 módulos

| Módulo | O que faz |
| --- | --- |
| **A. Roteiros dinâmicos** | O visitante escolhe o tempo (30, 60 ou 90 min) e o tema, e recebe um roteiro com as obras por sala. Funciona offline. |
| **B. Caça ao tesouro** | QR Codes junto às obras dão pontos e medalhas (1, 3 e 5 obras). |
| **C. Assistente de IA** | Responde a perguntas sobre as obras usando só os textos oficiais do museu (RAG). |
| **D. Afluência** | Mostra a ocupação das salas e sugere alternativas menos cheias. |

## 4. Arquitetura e modelação

Três componentes, cada um com a decisão registada num ADR (ver também [Arquitetura](docs/ARQUITETURA.md)):

| Componente | Tecnologia | Decisão |
| --- | --- | --- |
| PWA offline | React, TypeScript, service worker, IndexedDB | [ADR-02](docs/adr/adr_02_bd_local_indexeddb.md) |
| API principal | Spring Boot, arquitetura limpa em 3 camadas, REST | [ADR-01](docs/adr/adr_01_arquitetura_em_camadas_rest.md) |
| Serviço de IA | Python, FastAPI, RAG sobre os textos do museu | [ADR-03](docs/adr/adr_03_assistente_ia_rag.md) |

### Diagrama de classes (domínio)
![Diagrama de classes do domínio](docs/uml/diagrama_classes_dominio.png)

### Diagrama de sequência (assistente de IA)
O assistente só chama o modelo se existirem excertos relevantes, e o modelo só pode usar esses excertos. Estas são as duas defesas contra alucinações.

![Sequência do assistente de IA](docs/uml/sequencia_assistente_ia.png)

Mais diagramas: [classes](docs/uml/diagrama_classes.md) e [sequência (roteiro, assistente e QR)](docs/uml/diagramas_sequencia_roteiros_ia.md).

## 5. Estado do projeto

| Marco | Conteúdo | Estado |
| --- | --- | --- |
| **M0** | Repositório, README e Carta de Uso Responsável de IA | ✅ Concluído |
| **M1** | Visão de produto, backlog com 10 User Stories, Definition of Done e Sprint Backlog | ✅ Concluído (falta ligar o Kanban) |
| **M2** | ADR-01, ADR-02 e ADR-03 aprovados, diagrama de classes e diagramas de sequência | ✅ Concluído |
| **M3** | Módulos A e B funcionais, com testes e cobertura | ⏳ Em curso (falta o endpoint de roteiros) |
| **M4** | Integração contínua e logging em JSON | ⏳ Em curso (CI e `/health` feitos; falta o logging) |
| **M5** | Padrões Strategy e Observer, segurança (OWASP) e AI_LOG completo | ⏳ Em curso (análise de segurança feita; faltam os padrões nas rotas e na afluência) |
| **M6** | Release Candidate v1.0.0-RC e defesa final | ⏳ Em curso (manual e dívida técnica feitos) |

## 6. Gestão do projeto
* [Visão do produto](docs/vis_o_do_produto.md)
* [Stakeholders](docs/STAKEHOLDERS.md)
* [Matriz de rastreabilidade](docs/RASTREABILIDADE.md): requisitos, cenários BDD e testes
* [Backlog e User Stories](docs/backlog_e_user_stories.md): 10 histórias com os 3 Cs e 23 cenários BDD (Given / When / Then)
* [Sprint Backlog](docs/sprint_backlog.md): Sprint 1 concluído e Sprint 2 por concluir, com tarefas e responsáveis
* [Definition of Done](docs/definition_of_done.md)
* [Diagnóstico de bugs](docs/DIAGNOSTICO.md)
* [Operação: logs, estado do CI e `/health`](docs/OPERACAO.md)
* [Análise de segurança](docs/SEGURANCA.md): OWASP Top 10, STRIDE e dados de crianças
* [Perguntas de teste do assistente de IA](docs/PERGUNTAS_IA.md)
* [Manual de utilizador](docs/MANUAL_UTILIZADOR.md)
* [Dívida técnica](docs/DIVIDA_TECNICA.md)

## 7. Governação de IA
A equipa adota a filosofia *scaffold first, automate second* e compromete-se a ser transparente no uso de IA generativa. Tudo o que a IA gera é lido, testado e corrigido por nós antes de entrar no repositório.
* 📄 [Carta de Uso Responsável de IA](docs/CARTA_IA.md)
* 🔎 [Registo de Proveniência de IA (AI_LOG)](docs/AI_LOG.md)

## 8. Stack tecnológica
* **Frontend:** TypeScript, React (Progressive Web App)
* **Backend:** Java, Spring Boot
* **Assistente de IA:** Python, FastAPI
* **Dados:** IndexedDB (offline, no telemóvel); PostgreSQL previsto para o servidor
* **Qualidade:** JUnit, JaCoCo, PyTest, GitHub Actions

## 9. Como correr

**Precisa de:** Git, Node.js 22.22 ou superior, Python 3.12 ou superior, Java 17 ou superior e Maven.

```bash
git clone https://github.com/gtaipa/msr_esof.git
cd msr_esof
```

Cada componente corre num terminal próprio, a partir da pasta principal.

### Frontend (PWA)
```bash
cd frontend
npm install
npm run dev        # abrir http://localhost:5173
```
No PowerShell, se aparecer `running scripts is disabled`, usar `npm.cmd` em vez de `npm`.

### Assistente de IA (porta 8000)
```powershell
cd ia
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements-dev.txt
.venv\Scripts\python -m uvicorn app.main:app --port 8000
```
Em Linux ou macOS, usar `.venv/bin/python`. Por omissão corre em modo `local`, sem chave de API. Ver [ia/README.md](ia/README.md).

### Variáveis de ambiente
Sem configurar nada, a app corre com o assistente em modo `local`. Para usar o Gemini, definir as variáveis no terminal **antes** de arrancar o assistente. O ficheiro `.env` não é lido automaticamente.

```powershell
$env:IA_FORNECEDOR="gemini"
$env:GEMINI_API_KEY="<a tua chave>"
$env:IA_MODELO_CHAT="gemini-3.5-flash-lite"   # o modelo por omissão no código foi descontinuado
```

A lista completa está em [ia/.env.example](ia/.env.example). A chave nunca vai para o Git. O frontend não precisa de variáveis; [frontend/.env.example](frontend/.env.example) permite mudar o endereço da API.

### Experimentar
- **Caça ao tesouro:** escrever o código `MNSR:OBRA:o1`.
- **Chat IA:** perguntar "Quem fez O Desterro?".

### API (porta 8080)
```bash
cd backend
mvn spring-boot:run   # confirmar em http://localhost:8080/health
```

### Testes
| Componente | Comando (dentro da pasta) |
| --- | --- |
| Frontend | `npm run coverage` |
| Assistente de IA | `.venv\Scripts\python -m pytest` |
| API | `mvn verify` |

## 10. Estrutura do repositório

```
├── backend/   API Spring Boot
├── frontend/  PWA em React e TypeScript
├── ia/        Serviço do assistente de IA (Python)
└── docs/      Documentação do projeto
    ├── adr/   Decisões de arquitetura (ADR-01, 02 e 03)
    └── uml/   Diagramas de classes e de sequência
```

## 11. Equipa
**Equipa:** Guilherme Taipa, João Reis, José Martins e Ricardo Pereira.
