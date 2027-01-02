# language: pt
@tesouro @US-02
Funcionalidade: Validação de obras na caça ao tesouro
  Contexto:
    Dado que abri a aplicação pela primeira vez
    Quando navego para "Tesouro"

  @US-02.1
  Cenário: Validar uma obra pelo código escrito
    Quando submeto o código "MNSR:OBRA:o1"
    Então recebo a indicação "Encontraste «O Desterro»! +50 pontos."
    E o contador mostra 1 de 8 obras e 50 pontos

  Cenário: Ignorar espaços nas extremidades
    Quando submeto o código "  MNSR:OBRA:o2  "
    Então recebo a indicação "Encontraste «Flor Agreste»!"
    E o contador mostra 1 de 8 obras e 30 pontos

  @US-02.2
  Esquema do Cenário: Rejeitar o código <codigo> sem alterar o progresso
    Quando submeto o código "<codigo>"
    Então recebo a indicação "<aviso>"
    E o contador mostra 0 de 8 obras e 0 pontos

    Exemplos:
      | codigo          | aviso                         |
      | OUTRO:OBRA:o1   | Este código não é do MNSR.    |
      | MNSR:OBRA:o1:x  | Este código não é do MNSR.    |
      | MNSR:OBRA:o999  | Obra não encontrada.          |

  Cenário: Impedir o envio de um código vazio
    Então o botão de validação está desativado com o campo vazio ou só com espaços

  @US-02.3
  Cenário: Repetir uma obra após recarregar a página
    Quando submeto o código "MNSR:OBRA:o1"
    Então o contador mostra 1 de 8 obras e 50 pontos
    Quando recarrego a caça ao tesouro
    Então o contador mostra 1 de 8 obras e 50 pontos
    Quando submeto o código "MNSR:OBRA:o1"
    Então recebo a indicação "Já tinhas encontrado «O Desterro»."
    E o contador mostra 1 de 8 obras e 50 pontos

  @US-02.3
  Cenário: Validar a mesma obra em dois separadores
    Quando submeto o código "MNSR:OBRA:o1" em dois separadores em paralelo
    Então apenas um separador confirma a descoberta e o outro avisa da repetição
    E o contador mostra 1 de 8 obras e 50 pontos

  @camara
  Cenário: Ler o QR de uma obra através da câmara simulada
    Dado que a câmara mostra o QR de O Desterro
    Quando inicio a leitura por câmara
    Então recebo a indicação "Encontraste «O Desterro»!"
    E o contador mostra 1 de 8 obras e 50 pontos

  @camara
  Cenário: Usar o campo manual quando a câmara é recusada
    Dado que a permissão da câmara foi recusada
    Quando inicio a leitura por câmara
    Então vejo a alternativa à câmara
    Quando submeto o código "MNSR:OBRA:o1"
    Então o contador mostra 1 de 8 obras e 50 pontos
