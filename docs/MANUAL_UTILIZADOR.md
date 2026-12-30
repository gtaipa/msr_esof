# Manual de utilizador

A App MNSR Digital é um guia de bolso para visitar o Museu Nacional Soares dos Reis. Não é preciso criar conta.

A app ainda não está publicada. Para a abrir, segue a secção "Como correr" do [README](../README.md).

No fundo do ecrã há quatro separadores: **Início**, **Roteiros**, **Tesouro** e **Chat IA**.

## 1. Início

<img src="manual/inicio.png" width="260" alt="Ecrã inicial com o progresso, a próxima obra e o atalho para os roteiros">

- Mostra quantas obras já encontraste e quantas medalhas tens.
- Em **Próximo ponto** vês a obra seguinte e a sala. O botão **Validar chegada** abre a caça ao tesouro.
- **Escolher roteiro** abre os roteiros.

## 2. Roteiros

<img src="manual/roteiro.png" width="260" alt="Roteiro de escultura com o mapa de salas e a lista de obras">

1. Escolhe quanto tempo tens: 30, 60 ou 90 minutos.
2. Escolhe o que te interessa: escultura, pintura ou artes decorativas.
3. Toca em **Gerar roteiro**.

Aparece um mapa com a ordem das salas e a lista das obras, com o tempo de cada uma. O aviso "roteiro gerado no telemóvel" é normal: o servidor ainda não calcula roteiros.

## 3. Caça ao tesouro

<img src="manual/caca-ao-tesouro.png" width="260" alt="Ecrã da caça ao tesouro com o botão de ler QR Code e as medalhas">
<img src="manual/codigo-validado.png" width="260" alt="Mensagem de obra encontrada e medalha ganha">

1. Junto da obra, toca em **Ler QR Code** e aponta a câmara ao código.
2. Sem câmara, escreve o código (por exemplo `MNSR:OBRA:o1`) e toca em **Validar código**.
3. Cada obra nova dá pontos. Ganhas uma medalha com 1, 3 e 5 obras.

O progresso fica guardado no telemóvel, mesmo que feches a app.

## 4. Assistente de IA

<img src="manual/assistente.png" width="260" alt="Pergunta sobre O Desterro e resposta do guia com a fonte">

1. Escolhe quem está a perguntar: criança, jovem ou adulto.
2. Escreve a pergunta (até 500 caracteres) e toca em **Perguntar**.

A resposta vem dos textos sobre as obras e indica a fonte. Se não encontrar nenhum texto sobre o assunto, o guia diz que não sabe.

A linguagem só se adapta à idade quando o assistente usa o Gemini. No modo local, mostra o texto sobre a obra.

**Não escrevas o teu nome nem outros dados pessoais nas perguntas.**

## 5. Sem internet

Depois de a app ter sido aberta uma vez (na versão de produção):

| Funciona sem rede | Precisa de rede |
| --- | --- |
| Roteiros | Assistente de IA |
| Caça ao tesouro | |

## 6. Problemas comuns

| Problema | O que fazer |
| --- | --- |
| "Não foi possível usar a câmara" | Dá permissão à câmara ou escreve o código. A câmara exige HTTPS ou `localhost` |
| "Este código não é do MNSR" | O código tem de começar por `MNSR:OBRA:` |
| "Obra não encontrada" | O código não corresponde a nenhuma obra |
| "O assistente precisa de internet" | Liga-te à rede Wi-Fi |

> Nota: nesta versão, algumas obras da lista são dados de exemplo.
