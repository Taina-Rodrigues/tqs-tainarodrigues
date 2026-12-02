# Especificação: preço do ingresso do Cine Sertão

O Cine Sertão (fictício) precisa de uma função que calcule o preço de um ingresso.

## Interface

```js
precoIngresso(idade, diaSemana, estudante)
```

- `idade`: idade da pessoa, em anos (número inteiro).
- `diaSemana`: um destes textos: `"dom"`, `"seg"`, `"ter"`, `"qua"`, `"qui"`, `"sex"`, `"sab"`.
- `estudante`: `true` ou `false`.

Retorna o preço em reais (número com até duas casas decimais).

## Regras

**R1.** O preço da inteira é R$ 30,00.

**R2.** Crianças com até 2 anos de idade (inclusive) não pagam: o preço é R$ 0,00.

**R3.** Estudantes e pessoas com 60 anos ou mais pagam meia-entrada (50% da inteira).

**R4.** A meia-entrada não se acumula: um estudante com 60 anos ou mais paga uma única meia-entrada.

**R5.** Às terças-feiras, todo ingresso pago tem 20% de desconto, aplicado depois da meia-entrada, quando houver.

**R6.** A função deve lançar um erro quando:
- a idade não for um número inteiro, for negativa ou for maior que 120;
- o dia da semana não for um dos sete valores da interface.

## Exemplos

| Situação | Preço |
|---|---|
| Adulto, sábado | R$ 30,00 |
| Estudante, sábado | R$ 15,00 |
| Adulto, terça-feira | R$ 24,00 |
| Estudante, terça-feira | R$ 12,00 |
