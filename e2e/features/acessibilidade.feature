# language: pt
@acessibilidade @US-09 @RNF-04
Funcionalidade: Acessibilidade dos ecrãs da visita
  Contexto:
    Dado que abri a aplicação pela primeira vez

  @teclado
  Cenário: Percorrer a navegação principal pelo teclado
    Quando percorro os separadores com Tab e Enter
    Então estou em "Chat IA"

  @teclado @US-01.1
  Cenário: Escolher duração e tema pelas teclas de direção
    Dado que a API simulada responde com "sucesso"
    Quando navego para "Roteiros"
    E peço pelo teclado um roteiro de Pintura para 90 minutos
    Então vejo o roteiro da API com as duas obras e as salas pela ordem indicada

  @teclado @US-02.1
  Cenário: Validar uma obra com Enter
    Quando navego para "Tesouro"
    E confirmo o código "MNSR:OBRA:o1" com Enter
    Então recebo a indicação "Encontraste «O Desterro»! +50 pontos."
    E o contador mostra 1 de 8 obras e 50 pontos

  @teclado @US-04.1
  Cenário: Enviar uma pergunta com Enter
    Quando navego para "Chat IA"
    E envio a pergunta "Qual é o material?" com Enter
    Então a resposta 1 é "O material utilizado em O Desterro é o mármore." com fonte "O Desterro"
    E houve 1 pedido de chat com "Qual é o material?" para "adulto"

  @US-09.2
  Cenário: Identificar os controlos pelo nome acessível
    Então os campos, botões e ligações principais têm nomes acessíveis nos quatro ecrãs

  Cenário: Consultar os quatro ecrãs sem deslocamento horizontal
    Então os quatro ecrãs cabem na largura da janela

  @US-09.2
  Cenário: Dispor de espaço suficiente para tocar nos controlos principais
    Então os botões e ligações dos quatro ecrãs medem pelo menos 48 por 48 píxeis
