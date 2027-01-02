# language: pt
@medalhas @US-03.1
Funcionalidade: Pontos e medalhas da caça ao tesouro
  Contexto:
    Dado que abri a aplicação pela primeira vez
    Quando navego para "Tesouro"

  Esquema do Cenário: Somar pontos e confirmar as medalhas após <obras> descobertas
    Quando valido os códigos das obras "<ids>" por ordem
    Então o contador mostra <obras> de 8 obras e <pontos> pontos
    E o total de medalhas é <ganhas> e a nova medalha é "<nova>"
    Quando navego para "Início"
    Então a missão mostra <obras> de 8 obras e um total de medalhas igual a <ganhas>

    Exemplos:
      | ids            | obras | pontos | ganhas | nova            |
      | o1             | 1     | 50     | 1      | Primeiro Passo  |
      | o1,o2          | 2     | 80     | 1      | nenhuma         |
      | o1,o2,o3       | 3     | 100    | 2      | Explorador      |
      | o1,o2,o3,o4    | 4     | 120    | 2      | nenhuma         |
      | o1,o2,o3,o4,o5 | 5     | 150    | 3      | Mestre do Museu |
