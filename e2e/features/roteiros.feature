# language: pt
@roteiros @US-01
Funcionalidade: Roteiros por tema e tempo disponível
  Contexto:
    Dado que abri a aplicação pela primeira vez
    Quando navego para "Roteiros"

  Cenário: Opções iniciais do formulário
    Então estão selecionados 60 minutos e "Escultura" sem resultados

  @US-01.1
  Esquema do Cenário: Apresentar o roteiro recebido para <tema>
    Dado que a API simulada responde com "sucesso"
    Quando peço um roteiro de "<tema>" para <tempo> minutos
    Então vejo o roteiro da API com as duas obras e as salas pela ordem indicada

    Exemplos:
      | tema              | tempo |
      | Escultura         | 30    |
      | Pintura           | 60    |
      | Artes Decorativas | 90    |

  @US-01.2
  Esquema do Cenário: Gerar localmente <tema> em <tempo> minutos sem acesso à API
    Dado que a API simulada responde com "falha de rede"
    Quando peço um roteiro de "<tema>" para <tempo> minutos
    Então vejo um roteiro local de <total> minutos com as obras "<obras>" e as salas "<salas>"

    Exemplos:
      | tema              | tempo | total | obras    | salas |
      | Escultura         | 30    | 20    | o1,o2    | 3     |
      | Escultura         | 60    | 33    | o1,o2,o3 | 3,4   |
      | Escultura         | 90    | 33    | o1,o2,o3 | 3,4   |
      | Pintura           | 30    | 20    | o6       | 2     |
      | Pintura           | 60    | 48    | o5,o4,o6 | 1,2   |
      | Pintura           | 90    | 48    | o5,o4,o6 | 1,2   |
      | Artes Decorativas | 30    | 21    | o7,o8    | 2,4   |
      | Artes Decorativas | 60    | 21    | o7,o8    | 2,4   |
      | Artes Decorativas | 90    | 21    | o7,o8    | 2,4   |

  Cenário: Continuar a visita com o servidor indisponível
    Dado que a API simulada responde com "503"
    Quando peço um roteiro de "Escultura" para 30 minutos
    Então vejo um roteiro local de 20 minutos com as obras "o1,o2" e as salas "3"

  Cenário: Nenhuma obra cabe no tempo escolhido
    Dado que a API simulada responde com "lista vazia"
    Quando peço um roteiro de "Pintura" para 30 minutos
    Então vejo a mensagem de ausência de obras sem mapa nem aviso de rede

  Cenário: Substituir o resultado ao alterar as opções
    Dado que a API simulada responde com "sucesso"
    Quando peço um roteiro de "Escultura" para 60 minutos
    Então vejo o roteiro da API com as duas obras e as salas pela ordem indicada
    Dado que a API simulada responde com "falha de rede"
    Quando peço um roteiro de "Pintura" para 30 minutos
    Então vejo um roteiro local de 20 minutos com as obras "o6" e as salas "2"

  Cenário: Recuperar de uma resposta HTTP 200 sem lista de obras
    Dado que a API simulada responde com "resposta incompleta"
    Quando peço um roteiro de "Escultura" para 30 minutos
    Então vejo um roteiro local de 20 minutos com as obras "o1,o2" e as salas "3"
