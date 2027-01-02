# language: pt
@chat @US-04
Funcionalidade: Perguntar ao guia sobre as obras
  Contexto:
    Dado que abri a aplicação pela primeira vez
    Quando navego para "Chat IA"
    Então estou em "Chat IA"

  Cenário: Começar sem mensagens e impedir perguntas vazias ou só com espaços
    Então vejo a conversa vazia com Adulto selecionado e as três faixas etárias
    E não consigo enviar uma pergunta vazia ou só com espaços

  @US-04.1 @US-05
  Esquema do Cenário: Consultar a fonte e a resposta para <faixa>
    Quando escolho a faixa "<faixa>"
    E pergunto "  De que é feito «O Desterro»?  "
    Então a resposta 1 é "<texto>" com fonte "O Desterro"
    E houve 1 pedido de chat com "De que é feito «O Desterro»?" para "<valor>"

    Exemplos:
      | faixa   | valor   | texto                                         |
      | Criança | crianca | É uma estátua de mármore.                     |
      | Jovem   | jovem   | O Desterro é feito de mármore!                 |
      | Adulto  | adulto  | O material utilizado em O Desterro é o mármore. |

  @US-04.1 @US-04.2 @US-05
  Cenário: Manter a ordem ao mudar de faixa e passar de várias fontes a nenhuma
    Dado que o serviço do guia simula "várias fontes"
    Quando escolho a faixa "Criança"
    E pergunto "E as duas obras?"
    Então a resposta 1 é "As duas obras fazem parte da coleção." com fonte "O Desterro, Flor Agreste"
    E houve 1 pedido de chat com "E as duas obras?" para "crianca"
    Quando escolho a faixa "Jovem"
    E escolho a faixa "Adulto"
    Dado que o serviço do guia simula "sem informação"
    Quando pergunto "Vai chover?"
    Então vejo as duas trocas por ordem e a segunda sem fonte
    E houve 2 pedidos de chat com "Vai chover?" para "adulto"

  Cenário: Respeitar o limite de 500 caracteres
    Quando tento enviar 501 caracteres
    Então vejo a resposta do guia e só os primeiros 500 caracteres foram enviados

  Cenário: Impedir um segundo pedido enquanto o guia está a pensar
    Dado que a resposta fica pendente
    Quando pergunto "Que material foi usado?"
    Então houve 1 pedido de chat com "Que material foi usado?" para "adulto"
    E vejo o estado de espera e não consigo enviar outra pergunta
    Quando chega a resposta pendente
    Então recebo a resposta para adulto sem duplicação

  Esquema do Cenário: Voltar a perguntar depois de uma falha (<falha>)
    Dado que o serviço do guia simula "<falha>"
    Quando pergunto "De que é feita a obra?"
    Então vejo um aviso de "<aviso>" sem fontes
    E houve 1 pedido de chat com "De que é feita a obra?" para "adulto"
    Dado que o serviço do guia simula "sucesso"
    Quando pergunto "E agora?"
    Então a resposta 2 é "O material utilizado em O Desterro é o mármore." com fonte "O Desterro"
    E houve 2 pedidos de chat com "E agora?" para "adulto"

    Exemplos:
      | falha         | aviso    |
      | 422           | pergunta |
      | 500           | serviço  |
      | 503           | serviço  |
      | interrupção   | ligação  |
      | JSON inválido | serviço  |
      | incompleta    | serviço  |

  @pwa @US-04.3 @US-08.1 @RNF-02
  Cenário: Avisar sem contactar o guia até recuperar a ligação
    Dado que a aplicação já está em cache e fiquei sem rede
    Quando recarrego a página sem rede
    E pergunto "Quem é o autor?"
    Então vejo um aviso de "ligação" sem fontes
    E nenhum pedido chegou a sair do navegador
    Quando recupero a ligação
    E pergunto "Qual é o material?"
    Então a resposta 2 é "O material utilizado em O Desterro é o mármore." com fonte "O Desterro"
    E houve 1 pedido de chat com "Qual é o material?" para "adulto"
