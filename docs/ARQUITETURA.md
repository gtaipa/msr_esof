# Arquitetura - App MNSR Digital (Marco M2)

Este documento descreve a arquitetura que existe no código e indica o que ainda falta.

## 1. Componentes

```mermaid
flowchart LR
    V[Visitante] --> PWA[PWA em React]
    PWA --> IDB[(IndexedDB no telemóvel)]
    PWA -->|/api| API[API Spring Boot]
    PWA -->|/api/ia| IA[Assistente de IA em FastAPI]
    IA --> C[(Textos das obras em ia/corpus)]
```

| Componente | Camadas no código | Estado |
| :-- | :-- | :-- |
| `frontend/` | Ecrãs (`pages/`, `components/`) → serviços (`services/`) → dados (`data/`, IndexedDB) | Implementado |
| `ia/` | API (`main.py`) → `AssistenteRAG` → índice vetorial e modelo | Implementado |
| `backend/` | Domínio, Aplicação e Infraestrutura (ADR-01) | Só tem a camada de Infraestrutura, com o `GET /health` |

## 2. Diagrama de classes (domínio e serviços)

```mermaid
classDiagram
    direction LR
    class Sala {
        +string id
        +string nome
    }
    class Obra {
        +string id
        +string titulo
        +string autor
        +number ano
        +Tema tema
        +string salaId
        +number minutos
        +number pontos
    }
    class PedidoRoteiro {
        +DuracaoRoteiro tempo
        +Tema tema
    }
    class Roteiro {
        +string id
        +string nome
        +DuracaoRoteiro tempo
        +number minutosTotais
        +origem api ou local
    }
    class Medalha {
        +string id
        +string nome
        +number obrasNecessarias
    }
    class Validacao {
        +string obraId
        +string data
    }
    class ServicoTesouro {
        <<interface>>
        +lerCodigoQr(texto) ResultadoLeitura
        +registarValidacao(obraId) Promise~boolean~
        +listarValidacoes() Promise~Validacao[]~
    }
    class ServicoTesouroIndexedDB

    Obra "*" --> "1" Sala : esta em
    Roteiro o-- "*" Obra : inclui
    PedidoRoteiro ..> Roteiro : origina
    Validacao --> Obra : obraId
    ServicoTesouro ..> Validacao : guarda
    ServicoTesouroIndexedDB ..|> ServicoTesouro
```

Não existe uma classe `Visitante`: a app não guarda dados pessoais (RNF-03). Os desafios da caça ao tesouro ainda não são uma classe própria.

Os diagramas completos, incluindo os do assistente de IA, estão em [uml/diagrama_classes.md](uml/diagrama_classes.md).

## 3. Diagrama de sequência: validar um QR Code (US-02)

A validação é feita no telemóvel, para funcionar sem rede (RNF-02).

```mermaid
sequenceDiagram
    actor V as Visitante
    participant E as Ecrã Caça ao Tesouro
    participant S as ServicoTesouro
    participant BD as IndexedDB

    V->>E: lê o QR Code (ou escreve o código)
    E->>S: lerCodigoQr(texto)
    alt código inválido ou obra desconhecida
        S-->>E: inválido
        E-->>V: mensagem de erro
    else código válido
        S-->>E: obraId
        E->>S: registarValidacao(obraId)
        S->>BD: procura o obraId
        alt obra já validada
            S-->>E: false
            E-->>V: aviso de obra já encontrada
        else primeira validação
            S->>BD: guarda obraId e data
            S-->>E: true
            E-->>V: pontos e eventual medalha
        end
    end
```

Os diagramas do roteiro e do assistente de IA estão em [uml/diagramas_sequencia_roteiros_ia.md](uml/diagramas_sequencia_roteiros_ia.md).

## 4. Decisões de arquitetura
* [ADR-01: arquitetura em 3 camadas e API REST](adr/adr_01_arquitetura_em_camadas_rest.md)
* [ADR-02: IndexedDB para funcionar sem rede](adr/adr_02_bd_local_indexeddb.md)
* [ADR-03: assistente de IA com RAG](adr/adr_03_assistente_ia_rag.md)

## 5. Padrões de desenho

| Padrão | Onde está | Estado |
| :-- | :-- | :-- |
| Strategy | `GeradorEmbeddings` e `ModeloLinguagem` no assistente de IA | Implementado |
| Factory Method | `criar_assistente()` no assistente de IA | Implementado |
| Strategy no cálculo de roteiros | - | Por implementar (M5) |
| Observer na afluência das salas | - | Por implementar (M5) |
| Factory Method nos desafios da caça ao tesouro | - | Por implementar (M5) |
