# Operação (Marco M4)

## 1. Confirmar que a API está a funcionar
Abrir `http://localhost:8080/health`. A resposta esperada é:

```json
{"status":"UP"}
```

## 2. Onde ficam os logs

Os logs aparecem no ecrã; nenhum componente os grava em ficheiro.

| Componente | Onde ver | O que aparece hoje |
| :-- | :-- | :-- |
| API (Spring Boot) | Terminal onde foi arrancada | Mensagens de arranque e erros do Spring, em texto |
| Assistente de IA | Terminal onde corre o `uvicorn` | Arranque, cada pedido com o código HTTP e a mensagem `falha do fornecedor de IA` |
| App (PWA) | Consola do browser (F12) | Avisos `[roteiros] API indisponível` e `[chat] falha de rede` |

O assistente também regista `assistente pronto` e `pergunta respondida` com o nível `INFO`, mas **estas duas mensagens não aparecem**, porque o nível de log ainda não está configurado.

Por proteção de dados (RNF-03), o texto das perguntas não é registado.

## 3. Níveis de log

| Nível | O que significa | Exemplo na app |
| :-- | :-- | :-- |
| `TRACE` | Detalhe muito fino, só em desenvolvimento | - |
| `DEBUG` | Informação para quem está a programar | - |
| `INFO` | Funcionamento normal | `pergunta respondida` |
| `WARN` | Algo correu mal, mas a app continua | API indisponível, roteiro gerado no telemóvel |
| `ERROR` | Uma operação falhou | `falha do fornecedor de IA` |

## 4. Ver o estado do CI
O CI está em `.github/workflows/ci.yml` e corre em cada Pull Request e em cada push para a `main`.

* No Pull Request, separador **Checks**; ou no separador **Actions** do repositório.
* ✅ passou, ❌ falhou, 🟡 ainda está a correr.
* Se falhar, abrir o job e ler o passo marcado a vermelho.

| Job | O que verifica | Cobertura mínima |
| :-- | :-- | :-- |
| Backend | Compila e testa | 70% |
| Frontend | ESLint, tipos, testes, build e `npm audit` | 80% |
| Assistente de IA | Ruff, testes e `pip-audit` | 80% |
| Segredos | `gitleaks` procura chaves no histórico Git | - |

Os relatórios de cobertura do backend e do frontend ficam nos *artifacts* de cada execução.

## 5. O que falta
* Logs estruturados em JSON na API e no assistente de IA (exigidos no M4).
* Configurar o nível de log do assistente para as mensagens `INFO` aparecerem.
