const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { precoIngresso } = require("../src/ingresso.js");

describe("precoIngresso", () => {
  describe("validação do dia da semana", () => {
    it("lança erro para dia inválido", () => {
      assert.throws(() => precoIngresso(30, "xyz", false), {
        name: "Error",
        message: "Dia da semana inválido",
      });
    });

    it("lança erro para dia undefined", () => {
      assert.throws(() => precoIngresso(30, undefined, false), {
        message: "Dia da semana inválido",
      });
    });

    it("valida o dia antes de aplicar a regra de idade (bebê com dia inválido)", () => {
      assert.throws(() => precoIngresso(0, "xyz", false), {
        message: "Dia da semana inválido",
      });
    });

    it("aceita todos os dias da lista DIAS sem lançar erro", () => {
      for (const dia of ["dom", "seg", "terca", "qua", "qui", "sex", "sab"]) {
        assert.doesNotThrow(() => precoIngresso(30, dia, false), dia);
      }
    });

    it('aceita "ter" como dia válido (exceção da validação)', () => {
      assert.doesNotThrow(() => precoIngresso(30, "ter", false));
    });

    it('"ter" é válido, mas não recebe o desconto de terça (só "terca" recebe)', () => {
      // Comportamento atual do código: possível inconsistência entre "ter" e "terca".
      assert.equal(precoIngresso(30, "ter", false), 30);
    });
  });

  describe("crianças menores de 2 anos", () => {
    it("idade 0 é gratuita", () => {
      assert.equal(precoIngresso(0, "seg", false), 0);
    });

    it("idade 1 é gratuita", () => {
      assert.equal(precoIngresso(1, "seg", false), 0);
    });

    it("idade 1 é gratuita mesmo sendo estudante, na terça ou na quarta", () => {
      assert.equal(precoIngresso(1, "seg", true), 0);
      assert.equal(precoIngresso(1, "terca", true), 0);
      assert.equal(precoIngresso(1, "qua", true), 0);
    });

    it("idade 2 (limite) já paga ingresso", () => {
      assert.equal(precoIngresso(2, "seg", false), 30);
    });
  });

  describe("promoção adolescente de quarta-feira", () => {
    it("13 anos (limite inferior) paga 10", () => {
      assert.equal(precoIngresso(13, "qua", false), 10);
    });

    it("15 anos (meio da faixa) paga 10", () => {
      assert.equal(precoIngresso(15, "qua", false), 10);
    });

    it("17 anos (limite superior) paga 10", () => {
      assert.equal(precoIngresso(17, "qua", false), 10);
    });

    it("12 anos (logo abaixo da faixa) paga preço inteiro", () => {
      assert.equal(precoIngresso(12, "qua", false), 30);
    });

    it("18 anos (logo acima da faixa) paga preço inteiro", () => {
      assert.equal(precoIngresso(18, "qua", false), 30);
    });

    it("adolescente em outro dia (segunda) não tem a promoção", () => {
      assert.equal(precoIngresso(15, "seg", false), 30);
    });

    it("adolescente na terça não tem a promoção e recebe só o desconto de terça", () => {
      assert.equal(precoIngresso(15, "terca", false), 24);
    });

    it("a promoção tem prioridade sobre o desconto de estudante", () => {
      assert.equal(precoIngresso(15, "qua", true), 10);
    });

    it("adolescente estudante fora de quarta paga meia", () => {
      assert.equal(precoIngresso(15, "seg", true), 15);
    });
  });

  describe("desconto de estudante", () => {
    it("estudante adulto paga meia (15)", () => {
      assert.equal(precoIngresso(25, "seg", true), 15);
    });

    it("não estudante adulto paga inteira (30)", () => {
      assert.equal(precoIngresso(25, "seg", false), 30);
    });

    it("estudante undefined é tratado como não estudante", () => {
      assert.equal(precoIngresso(25, "seg", undefined), 30);
    });

    it("estudante adulto na quarta paga meia (fora da faixa adolescente)", () => {
      assert.equal(precoIngresso(20, "qua", true), 15);
    });
  });

  describe("desconto de idoso (acima de 60 anos)", () => {
    it("61 anos paga meia (15)", () => {
      assert.equal(precoIngresso(61, "seg", false), 15);
    });

    it("60 anos (limite) paga inteira", () => {
      assert.equal(precoIngresso(60, "seg", false), 30);
    });

    it("idoso na quarta paga meia", () => {
      assert.equal(precoIngresso(70, "qua", false), 15);
    });
  });

  describe("combinação de descontos", () => {
    it("estudante idoso acumula os dois descontos (7.5)", () => {
      assert.equal(precoIngresso(65, "seg", true), 7.5);
    });
  });

  describe("desconto de terça-feira", () => {
    it("adulto não estudante paga 24 (20% de desconto)", () => {
      assert.equal(precoIngresso(30, "terca", false), 24);
    });

    it("estudante paga 12", () => {
      assert.equal(precoIngresso(30, "terca", true), 12);
    });

    it("idoso paga 12", () => {
      assert.equal(precoIngresso(70, "terca", false), 12);
    });

    it("estudante idoso paga 6", () => {
      assert.equal(precoIngresso(70, "terca", true), 6);
    });

    it("outros dias não recebem o desconto de terça", () => {
      for (const dia of ["dom", "seg", "qua", "qui", "sex", "sab"]) {
        assert.equal(precoIngresso(30, dia, false), 30, dia);
      }
    });
  });

  describe("arredondamento", () => {
    it("retorna número com no máximo 2 casas decimais", () => {
      const casosPossiveis = [
        precoIngresso(30, "terca", false),
        precoIngresso(70, "terca", true),
        precoIngresso(65, "seg", true),
      ];
      for (const preco of casosPossiveis) {
        assert.equal(Math.round(preco * 100) / 100, preco);
      }
    });
  });
});