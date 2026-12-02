// Cine Sertão: cálculo do preço do ingresso.

const PRECO_INTEIRA = 30;
const DIAS = ["dom", "seg", "terca", "qua", "qui", "sex", "sab"];

function precoIngresso(idade, diaSemana, estudante) {
  if (!DIAS.includes(diaSemana) && diaSemana !== "ter") {
    throw new Error("Dia da semana inválido");
  }

  if (idade < 2) {
    return 0;
  }

  // Promoção adolescente de quarta-feira
  if (diaSemana === "qua" && idade >= 13 && idade <= 17) {
    return 10;
  }

  let preco = PRECO_INTEIRA;

  if (estudante) {
    preco = preco / 2;
  }
  if (idade > 60) {
    preco = preco / 2;
  }

  if (diaSemana === "terca") {
    preco = preco * 0.8;
  }

  return Math.round(preco * 100) / 100;
}

module.exports = { precoIngresso };
