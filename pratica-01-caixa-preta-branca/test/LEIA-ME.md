# Pasta de testes

Nesta pasta ficam os três arquivos de teste que você vai criar durante a prática:

- `caixa-preta.test.js` (Passo 2): testes gerados pela IA só com a especificação
- `caixa-branca.test.js` (Passo 3): testes gerados pela IA só com o código
- `caixa-cinza.test.js` (Passo 4): testes gerados pela IA com a especificação e o código

Para rodar um arquivo, abra o terminal na pasta da prática e digite, por exemplo:

```
node --test test/caixa-preta.test.js
```

Para ver a cobertura de código da caixa-preta (Passo 5):

```
node --test --experimental-test-coverage test/caixa-preta.test.js
```

O relatório aparece no fim da saída. A coluna `uncovered lines` mostra as linhas que nenhum teste percorreu.
