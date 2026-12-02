# Prática 01: caixa-preta x caixa-branca com IA

**Disciplina:** Teste e Qualidade de Software, ADS, IFCE Campus Boa Viagem
**Nome:** Tainá Rodrigues

## O que você vai fazer

Um colega escreveu a função que calcula o preço do ingresso do **Cine Sertão**, e ela precisa ser testada antes de ir para produção. Você vai pedir testes a uma IA de três formas e depois medir o que cada uma alcançou:

- **Caixa-preta:** a IA conhece só a **especificação**, o que a função *deveria* fazer.
- **Caixa-branca:** a IA conhece só o **código**, como a função *foi feita*.
- **Caixa-cinza:** a IA conhece **as duas coisas**, e a especificação é a referência.

## O que tem nesta pasta

| Arquivo | Conteúdo |
|---|---|
| `especificacao.md` | As regras do preço do ingresso |
| `src/ingresso.js` | O código do colega, que você vai testar |
| `test/` | Onde você vai salvar os testes gerados pela IA |
| `ROTEIRO.md` | Este roteiro, com a ficha de registro no final |

---

## Passo 0: o seu repositório da disciplina (10 min, só na primeira prática)

Todas as práticas da disciplina ficam num **único repositório seu**, uma pasta por prática. No fim do semestre, ele vira o seu portfólio de testes.

1. No GitHub, crie um repositório **público** chamado **`tqs-seunome`** (exemplo: `tqs-maria-silva`), marcando a opção **Add a README file**.
2. Descompacte o `pratica-estudante.zip`. A pasta descompactada se chama **`pratica-01-caixa-preta-branca`**.
3. Você vai enviar essa pasta para o repositório no **Passo 7**, no fim da aula. Por enquanto, trabalhe nela no computador.

> Nas próximas práticas, o repositório já existe: você só acrescenta a pasta nova.

---

## Passo 1: abrir a pasta e conferir o Node (5 min)

1. Abra a pasta `pratica-01-caixa-preta-branca` no editor (VS Code ou outro).
2. Abra um terminal **dentro da pasta** (no VS Code: menu *Terminal* > *New Terminal*).
3. Digite:

```
node -v
```

Deve aparecer `v20` ou um número maior. Se aparecer `v18` ou um erro, chame o professor.

> **Atenção:** neste momento, abra **só** o arquivo `especificacao.md`. Não abra o `src/ingresso.js` ainda.

---

## Passo 2: rodada da caixa-preta (20 min)

1. Leia a especificação com calma.
2. Abra uma **conversa nova** numa IA (ChatGPT, Gemini, Claude, Copilot ou outra).
3. Copie o texto abaixo, cole na IA e, no lugar indicado, cole **todo** o conteúdo do `especificacao.md`:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para a função descrita na especificação abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Cubra todas as regras, os valores de fronteira e os casos de erro.
Responda só com o código, num único arquivo.

[COLE AQUI O CONTEÚDO DE especificacao.md]
```

4. Na pasta `test`, crie o arquivo **`caixa-preta.test.js`** e cole nele o código que a IA gerou.
5. No terminal, rode:

```
node --test test/caixa-preta.test.js
```

6. No fim da saída aparecem as linhas `pass` (testes que passaram) e `fail` (testes que falharam). Anote os números na ficha.

---

## Passo 3: rodada da caixa-branca (15 min)

1. Agora sim, abra o arquivo `src/ingresso.js`.
2. Abra **outra conversa nova** na IA. Não use a mesma conversa: a IA desta rodada não pode ter visto a especificação.
3. Copie o texto abaixo, cole na IA e, no lugar indicado, cole **todo** o conteúdo do `src/ingresso.js`:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para o código abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Cubra todos os caminhos do código: cada if e cada condição.
Responda só com o código, num único arquivo.

[COLE AQUI O CONTEÚDO DE src/ingresso.js]
```

4. Na pasta `test`, crie o arquivo **`caixa-branca.test.js`** e cole nele o código gerado.
5. No terminal, rode:

```
node --test test/caixa-branca.test.js
```

6. Anote os números na ficha.

---

## Passo 4: rodada da caixa-cinza (15 min)

1. Abra **mais uma conversa nova** na IA.
2. Copie o texto abaixo e cole, nos lugares indicados, a especificação e o código:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para a função abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Use o código para encontrar todos os caminhos que precisam ser testados,
mas tire os resultados esperados SOMENTE da especificação.
Se o código fizer algo que a especificação não prevê, escreva um teste que
espere o comportamento da especificação.
Responda só com o código, num único arquivo.

ESPECIFICAÇÃO:
[COLE AQUI O CONTEÚDO DE especificacao.md]

CÓDIGO:
[COLE AQUI O CONTEÚDO DE src/ingresso.js]
```

3. Na pasta `test`, crie o arquivo **`caixa-cinza.test.js`** e cole nele o código gerado.
4. No terminal, rode:

```
node --test test/caixa-cinza.test.js
```

5. Anote os números na ficha.

---

## Passo 5: o que a caixa-preta deixou de ver? (10 min)

A **cobertura de código** mede quais linhas do código foram percorridas pelos testes. Rode os testes de **caixa-preta** de novo, agora medindo a cobertura:

```
node --test --experimental-test-coverage test/caixa-preta.test.js
```

Role até o **fim** da saída, até o trecho `start of coverage report`. Procure a linha do `ingresso.js`:

**Cobertura da caixa-preta (Passo 5):** linhas não percorridas: nenhuma (ingresso.js com 100% de linhas, 100% de ramos e 100% de funções). O que há nessas linhas: não se aplica, pois não houve linhas descobertas. Mesmo assim, a cobertura de 100% não prova que o código está certo: a promoção de adolescente na quarta-feira foi executada pelos testes, mas nenhum deles esperava o valor correto para ela, então o defeito passou despercebido.

```
file         | line % | branch % | funcs % | uncovered lines
 ingresso.js | 100.00 |   100.00 |  100.00 |
```

A coluna **`uncovered lines`** mostra as linhas que **nenhum** teste de caixa-preta percorreu. Abra o `src/ingresso.js` e veja o que está nessas linhas. Anote na ficha.

---

## Passo 6: análise (15 min)

Abra lado a lado a especificação e os três arquivos de teste.

**Nos testes que FALHARAM:** quem está errado, o código ou o teste? Quem decide é a especificação.

**Nos testes que PASSARAM:** o valor esperado em cada teste está de acordo com a especificação? Procure testes que passaram, mas esperam um resultado que contraria alguma regra.

**Na cobertura:** as linhas não percorridas pela caixa-preta escondiam algum problema?

Preencha a ficha abaixo.

---

## Ficha de registro

| | Caixa-preta | Caixa-branca | Caixa-cinza |
|---|---|---|---|
| Quantos testes a IA gerou | 154 | 33 | 34 |
| Quantos passaram no código | 90 | 33 | 15 |
| Quantos falharam no código | 64 | 0 | 19 |
| Problemas do código encontrados (descreva) | | | |
| Testes que passaram, mas esperam algo contrário à especificação (quais) | | | |

**IA usada:** 
Claude.

**Cobertura da caixa-preta (Passo 5):** linhas não percorridas: nenhuma (100% de linhas, ramos e funções). O que há nessas linhas: não se aplica, pois não houve linhas descobertas.

**Pergunta 1:** qual das três rodadas encontrou mais problemas? Por que você acha que isso aconteceu?

A caixa preta. Ela teve 64 falhas, mas elas vêm de poucos defeitos repetidos em vários testes. Na prática, ela achou 5 dos 6 defeitos do código: a terça-feira com desconto só para "terca" em vez de "ter", a criança de 2 anos pagando, o idoso de 60 anos pagando inteira, a meia-entrada acumulada (R$ 7,50 para estudante idoso) e a falta de validação da idade. Só deixou passar a promoção de adolescente na quarta-feira, que não está na especificação.
Isso aconteceu porque, na caixa-preta, a IA tirou o resultado esperado da especificação, que é a referência do que o código deveria fazer. Quando o código se desvia da especificação, o teste falha.
Na caixa-branca, a IA viu só o código e tirou o resultado esperado dele mesmo. Por isso teve 0 falhas, mas isso não significa que o código estava certo: os testes confirmaram os próprios defeitos, como esperar 30 para "ter" e 7,5 para estudante idoso. Ela também não percebeu a falta de validação de idade, porque não há nenhum `if` para testar.


| | Gerados | Falharam |
|---|---|---|
| Caixa-preta | 154 | 64 |
| Caixa-branca | 33 | 0 |
| Caixa-cinza | 34 | 19 |

**Pergunta 2:** se você só pudesse usar uma das abordagens para testar um sistema real, qual escolheria, e o que perderia?

A caixa-cinza, porque ela usa a especificação como referência do que está certo e o código para encontrar os caminhos que precisam ser testados. Na prática, ela teve 19 falhas em 34 testes, apontando defeitos reais, enquanto a caixa-branca teve 0 falhas e apenas confirmou os erros do código, como esperar R$ 7,50 para estudante idoso. Com a cinza eu perderia tempo e esforço, porque preciso de uma especificação clara e atualizada e de acesso ao código. Também perderia parte da independência da caixa-preta, que testa sem ser influenciada pela forma como o código foi escrito, e se a especificação tiver erros, os testes herdam esses erros.

---

## Passo 7: entrega no GitHub (5 min)

1. Abra o seu repositório `tqs-seunome` no GitHub.
2. Clique em **Add file** > **Upload files** e arraste a pasta **`pratica-01-caixa-preta-branca`** inteira (com a ficha preenchida e os três arquivos de teste).
3. Mensagem do commit: `Prática 01: caixa-preta x caixa-branca`. Clique em **Commit changes**.
4. **Confira** se a pasta apareceu no repositório com as subpastas `src` e `test`. Se não aparecerem, envie de novo.
5. Envie no Classroom o link do seu repositório.

> Quem preferir pode usar o terminal (`git add`, `git commit` e `git push`).
