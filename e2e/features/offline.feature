# language: pt
@pwa @US-08 @US-08.1 @RNF-02
Funcionalidade: Visita sem ligação após instalar a PWA
  Contexto:
    Dado que abri a aplicação pela primeira vez
    E que a aplicação já está em cache e fiquei sem rede

  Cenário: Recarregar a página inicial sem ligação
    Quando recarrego a página sem rede
    Então estou em "Início"
    E vejo a missão sem progresso e as quatro opções de navegação
    Quando navego para "Roteiros"
    Então estou em "Roteiros"
    Quando navego para "Tesouro"
    Então estou em "Tesouro"
    Quando navego para "Chat IA"
    Então estou em "Chat IA"
    Quando navego para "Início"
    Então estou em "Início"

  @US-01.2
  Cenário: Gerar o roteiro e consultar o mapa sem rede
    Dado que a API simulada responde com "sucesso"
    Quando navego para "Roteiros"
    E recarrego a página sem rede
    E peço um roteiro de "Escultura" para 60 minutos
    Então vejo um roteiro local de 33 minutos com as obras "o1,o2,o3" e as salas "3,4"
    Quando recupero a ligação
    E peço um roteiro de "Escultura" para 60 minutos
    Então vejo o roteiro da API com as duas obras e as salas pela ordem indicada

  @US-02.1 @camara
  Cenário: Ler o QR pela câmara após recarregar sem rede
    Quando recarrego a página sem rede
    E navego para "Tesouro"
    Dado que a câmara mostra o QR de O Desterro
    E inicio a leitura por câmara
    Então recebo a indicação "Encontraste «O Desterro»!"
    E o contador mostra 1 de 8 obras e 50 pontos
    E o total de medalhas é 1 e a nova medalha é "Primeiro Passo"

  @US-02.2 @US-02.3
  Cenário: Rejeitar códigos inválidos e repetidos sem rede
    Quando navego para "Tesouro"
    E submeto o código "OUTRO:OBRA:o1"
    Então recebo a indicação "Este código não é do MNSR."
    E o contador mostra 0 de 8 obras e 0 pontos
    Quando submeto o código "MNSR:OBRA:o1"
    Então o contador mostra 1 de 8 obras e 50 pontos
    Quando recarrego a página sem rede
    E submeto o código "MNSR:OBRA:o1"
    Então recebo a indicação "Já tinhas encontrado «O Desterro»."
    E o contador mostra 1 de 8 obras e 50 pontos

  @US-03.1 @US-08.2
  Cenário: Manter pontos e medalhas ao reabrir sem rede e recuperar a ligação
    Quando navego para "Tesouro"
    E valido os códigos das obras "o1,o2,o3" por ordem
    Então o total de medalhas é 2 e a nova medalha é "Explorador"
    Quando fecho e volto a abrir a aplicação sem rede
    Então a missão mostra 3 de 8 obras e um total de medalhas igual a 2
    Quando navego para "Tesouro"
    E recarrego a página sem rede
    Então o contador mostra 3 de 8 obras e 100 pontos
    Quando recupero a ligação
    E recarrego a caça ao tesouro
    Então o contador mostra 3 de 8 obras e 100 pontos
    Quando navego para "Início"
    Então a missão mostra 3 de 8 obras e um total de medalhas igual a 2
