# language: pt
@navegacao
Funcionalidade: Navegação do visitante
  Contexto:
    Dado que abri a aplicação pela primeira vez

  Cenário: Consultar a missão inicial
    Então vejo a missão sem progresso e as quatro opções de navegação

  Cenário: Abrir os roteiros pela página inicial
    Quando uso o atalho "Escolher roteiro"
    Então estou em "Roteiros"

  Cenário: Abrir a caça ao tesouro pela página inicial
    Quando uso o atalho "Validar chegada"
    Então estou em "Tesouro"

  Cenário: Percorrer a barra de navegação e regressar ao início
    Quando navego para "Roteiros"
    Então estou em "Roteiros"
    Quando navego para "Tesouro"
    Então estou em "Tesouro"
    Quando navego para "Chat IA"
    Então estou em "Chat IA"
    Quando navego para "Início"
    Então estou em "Início"
