const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const { precoIngresso } = require("../src/ingresso.js");

describe("R1: preço da inteira", () => {
  test("adulto no sábado paga R$ 30,00", () => {
    assert.equal(precoIngresso(30, "sab", false), 30);
  });

  test("inteira em cada dia que não é terça", () => {
    for (const dia of ["dom", "seg", "qua", "qui", "sex", "sab"]) {
      assert.equal(precoIngresso(30, dia, false), 30, `dia ${dia}`);
    }
  });

  test("adolescente (13 a 17 anos) na quarta paga inteira, sem promoção não prevista", () => {
    assert.equal(precoIngresso(13, "qua", false), 30);
    assert.equal(precoIngresso(15, "qua", false), 30);
    assert.equal(precoIngresso(17, "qua", false), 30);
  });

  test("adolescente na quarta que é estudante paga meia-entrada", () => {
    assert.equal(precoIngresso(15, "qua", true), 15);
  });
});

describe("R2: crianças até 2 anos não pagam", () => {
  test("0 anos paga R$ 0,00", () => {
    assert.equal(precoIngresso(0, "sab", false), 0);
  });

  test("1 ano paga R$ 0,00", () => {
    assert.equal(precoIngresso(1, "sab", false), 0);
  });

  test("2 anos (inclusive) paga R$ 0,00", () => {
    assert.equal(precoIngresso(2, "sab", false), 0);
  });

  test("3 anos já paga inteira", () => {
    assert.equal(precoIngresso(3, "sab", false), 30);
  });

  test("criança de até 2 anos não paga na terça", () => {
    assert.equal(precoIngresso(2, "ter", false), 0);
    assert.equal(precoIngresso(1, "ter", false), 0);
  });

  test("criança de até 2 anos que é estudante não paga", () => {
    assert.equal(precoIngresso(2, "sab", true), 0);
  });
});

describe("R3: meia-entrada para estudantes e idosos", () => {
  test("estudante no sábado paga R$ 15,00", () => {
    assert.equal(precoIngresso(20, "sab", true), 15);
  });

  test("pessoa com 60 anos (inclusive) paga meia-entrada", () => {
    assert.equal(precoIngresso(60, "sab", false), 15);
  });

  test("pessoa com 59 anos não estudante paga inteira", () => {
    assert.equal(precoIngresso(59, "sab", false), 30);
  });

  test("pessoa com 61 anos paga meia-entrada", () => {
    assert.equal(precoIngresso(61, "sab", false), 15);
  });

  test("idoso com mais de 60 anos paga meia-entrada", () => {
    assert.equal(precoIngresso(80, "dom", false), 15);
  });
});

describe("R4: meia-entrada não se acumula", () => {
  test("estudante com 60 anos paga uma única meia-entrada", () => {
    assert.equal(precoIngresso(60, "sab", true), 15);
  });

  test("estudante com mais de 60 anos paga uma única meia-entrada", () => {
    assert.equal(precoIngresso(70, "sab", true), 15);
  });

  test("estudante idoso na terça paga meia-entrada única com desconto", () => {
    assert.equal(precoIngresso(70, "ter", true), 12);
  });
});

describe("R5: desconto de 20% na terça-feira", () => {
  test("adulto na terça paga R$ 24,00", () => {
    assert.equal(precoIngresso(30, "ter", false), 24);
  });

  test("estudante na terça paga R$ 12,00", () => {
    assert.equal(precoIngresso(30, "ter", true), 12);
  });

  test("idoso na terça paga R$ 12,00", () => {
    assert.equal(precoIngresso(65, "ter", false), 12);
  });

  test("idoso de exatamente 60 anos na terça paga R$ 12,00", () => {
    assert.equal(precoIngresso(60, "ter", false), 12);
  });

  test("outros dias não recebem o desconto de terça", () => {
    assert.equal(precoIngresso(30, "seg", false), 30);
    assert.equal(precoIngresso(30, "qua", false), 30);
  });
});

describe("R6: validação de entradas", () => {
  test("idade negativa lança erro", () => {
    assert.throws(() => precoIngresso(-1, "sab", false));
  });

  test("idade maior que 120 lança erro", () => {
    assert.throws(() => precoIngresso(121, "sab", false));
  });

  test("idade 120 é válida", () => {
    assert.equal(precoIngresso(120, "sab", false), 15);
  });

  test("idade 0 é válida", () => {
    assert.equal(precoIngresso(0, "sab", false), 0);
  });

  test("idade não inteira lança erro", () => {
    assert.throws(() => precoIngresso(30.5, "sab", false));
    assert.throws(() => precoIngresso(0.5, "sab", false));
  });

  test("idade que não é número lança erro", () => {
    assert.throws(() => precoIngresso("30", "sab", false));
    assert.throws(() => precoIngresso(NaN, "sab", false));
    assert.throws(() => precoIngresso(undefined, "sab", false));
    assert.throws(() => precoIngresso(null, "sab", false));
  });

  test("idade infinita lança erro", () => {
    assert.throws(() => precoIngresso(Infinity, "sab", false));
    assert.throws(() => precoIngresso(-Infinity, "sab", false));
  });

  test("dia da semana inválido lança erro", () => {
    assert.throws(() => precoIngresso(30, "xyz", false));
    assert.throws(() => precoIngresso(30, "", false));
    assert.throws(() => precoIngresso(30, undefined, false));
    assert.throws(() => precoIngresso(30, "SAB", false));
    assert.throws(() => precoIngresso(30, "segunda", false));
  });

  test("'terca' (com nome por extenso) não é um dia válido", () => {
    assert.throws(() => precoIngresso(30, "terca", false));
  });

  test("os sete dias válidos não lançam erro", () => {
    for (const dia of ["dom", "seg", "ter", "qua", "qui", "sex", "sab"]) {
      assert.doesNotThrow(() => precoIngresso(30, dia, false), `dia ${dia}`);
    }
  });

  test("idade inválida lança erro mesmo com dia inválido ou válido", () => {
    assert.throws(() => precoIngresso(-5, "ter", true));
    assert.throws(() => precoIngresso(200, "ter", true));
  });
});