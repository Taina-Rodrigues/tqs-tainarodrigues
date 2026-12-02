"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { precoIngresso } = require("../src/ingresso.js");

const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
const DIAS_SEM_TERCA = DIAS.filter((d) => d !== "ter");

// Compara valores monetários evitando problemas de ponto flutuante
function assertPreco(real, esperado, mensagem) {
  assert.equal(
    Math.round(real * 100),
    Math.round(esperado * 100),
    mensagem || `esperado ${esperado}, recebido ${real}`
  );
}

test("retorna um número", () => {
  assert.equal(typeof precoIngresso(30, "sab", false), "number");
});

test("retorna valores com no máximo duas casas decimais", () => {
  for (const dia of DIAS) {
    for (const idade of [0, 2, 3, 17, 18, 59, 60, 120]) {
      for (const estudante of [true, false]) {
        const preco = precoIngresso(idade, dia, estudante);
        assert.equal(
          Math.round(preco * 100) / 100,
          preco,
          `${idade}/${dia}/${estudante} => ${preco}`
        );
      }
    }
  }
});

test("exemplos da especificação", async (t) => {
  await t.test("adulto, sábado: R$ 30,00", () => {
    assertPreco(precoIngresso(30, "sab", false), 30);
  });
  await t.test("estudante, sábado: R$ 15,00", () => {
    assertPreco(precoIngresso(20, "sab", true), 15);
  });
  await t.test("adulto, terça-feira: R$ 24,00", () => {
    assertPreco(precoIngresso(30, "ter", false), 24);
  });
  await t.test("estudante, terça-feira: R$ 12,00", () => {
    assertPreco(precoIngresso(20, "ter", true), 12);
  });
});

test("R1: inteira custa R$ 30,00 em todos os dias exceto terça", async (t) => {
  for (const dia of DIAS_SEM_TERCA) {
    await t.test(`adulto de 30 anos, ${dia}`, () => {
      assertPreco(precoIngresso(30, dia, false), 30);
    });
  }
});

test("R2: crianças até 2 anos não pagam", async (t) => {
  await t.test("0 anos paga R$ 0,00", () => {
    assertPreco(precoIngresso(0, "sab", false), 0);
  });
  await t.test("1 ano paga R$ 0,00", () => {
    assertPreco(precoIngresso(1, "sab", false), 0);
  });
  await t.test("2 anos (fronteira, inclusive) paga R$ 0,00", () => {
    assertPreco(precoIngresso(2, "sab", false), 0);
  });
  await t.test("3 anos (logo após a fronteira) paga inteira", () => {
    assertPreco(precoIngresso(3, "sab", false), 30);
  });
  await t.test("criança de 2 anos estudante paga R$ 0,00", () => {
    assertPreco(precoIngresso(2, "sab", true), 0);
  });
  await t.test("criança de 0 anos estudante paga R$ 0,00", () => {
    assertPreco(precoIngresso(0, "sab", true), 0);
  });
  await t.test("criança de 2 anos na terça-feira paga R$ 0,00", () => {
    assertPreco(precoIngresso(2, "ter", false), 0);
  });
  await t.test("criança de 2 anos estudante na terça-feira paga R$ 0,00", () => {
    assertPreco(precoIngresso(2, "ter", true), 0);
  });
  await t.test("criança de 0 anos não paga em nenhum dia da semana", () => {
    for (const dia of DIAS) {
      assertPreco(precoIngresso(0, dia, false), 0, `dia ${dia}`);
    }
  });
});

test("R3: meia-entrada para estudantes", async (t) => {
  await t.test("estudante de 3 anos (primeira idade paga) paga meia", () => {
    assertPreco(precoIngresso(3, "sab", true), 15);
  });
  await t.test("estudante de 17 anos paga meia", () => {
    assertPreco(precoIngresso(17, "sab", true), 15);
  });
  await t.test("estudante de 25 anos paga meia", () => {
    assertPreco(precoIngresso(25, "sab", true), 15);
  });
  await t.test("estudante de 59 anos paga meia", () => {
    assertPreco(precoIngresso(59, "sab", true), 15);
  });
  await t.test("estudante paga meia em todos os dias exceto terça", () => {
    for (const dia of DIAS_SEM_TERCA) {
      assertPreco(precoIngresso(20, dia, true), 15, `dia ${dia}`);
    }
  });
  await t.test("não estudante de 18 anos paga inteira", () => {
    assertPreco(precoIngresso(18, "sab", false), 30);
  });
});

test("R3: meia-entrada para pessoas com 60 anos ou mais", async (t) => {
  await t.test("59 anos, não estudante (logo antes da fronteira) paga inteira", () => {
    assertPreco(precoIngresso(59, "sab", false), 30);
  });
  await t.test("60 anos (fronteira, inclusive) paga meia", () => {
    assertPreco(precoIngresso(60, "sab", false), 15);
  });
  await t.test("61 anos paga meia", () => {
    assertPreco(precoIngresso(61, "sab", false), 15);
  });
  await t.test("80 anos paga meia", () => {
    assertPreco(precoIngresso(80, "sab", false), 15);
  });
  await t.test("120 anos (idade máxima válida) paga meia", () => {
    assertPreco(precoIngresso(120, "sab", false), 15);
  });
  await t.test("idoso paga meia em todos os dias exceto terça", () => {
    for (const dia of DIAS_SEM_TERCA) {
      assertPreco(precoIngresso(65, dia, false), 15, `dia ${dia}`);
    }
  });
});

test("R4: meia-entrada não se acumula", async (t) => {
  await t.test("estudante de 60 anos paga uma única meia (R$ 15,00)", () => {
    assertPreco(precoIngresso(60, "sab", true), 15);
  });
  await t.test("estudante de 61 anos paga uma única meia (R$ 15,00)", () => {
    assertPreco(precoIngresso(61, "sab", true), 15);
  });
  await t.test("estudante de 120 anos paga uma única meia (R$ 15,00)", () => {
    assertPreco(precoIngresso(120, "sab", true), 15);
  });
  await t.test("estudante idoso não paga um quarto da inteira", () => {
    assert.notEqual(precoIngresso(70, "sab", true), 7.5);
  });
  await t.test("estudante idoso na terça paga R$ 12,00 (meia única + 20%)", () => {
    assertPreco(precoIngresso(70, "ter", true), 12);
  });
  await t.test("estudante idoso na terça não paga R$ 6,00", () => {
    assert.notEqual(precoIngresso(70, "ter", true), 6);
  });
});

test("R5: desconto de 20% às terças-feiras", async (t) => {
  await t.test("adulto na terça paga R$ 24,00", () => {
    assertPreco(precoIngresso(30, "ter", false), 24);
  });
  await t.test("estudante na terça paga R$ 12,00 (desconto após a meia)", () => {
    assertPreco(precoIngresso(20, "ter", true), 12);
  });
  await t.test("idoso de 60 anos na terça paga R$ 12,00", () => {
    assertPreco(precoIngresso(60, "ter", false), 12);
  });
  await t.test("idoso de 80 anos na terça paga R$ 12,00", () => {
    assertPreco(precoIngresso(80, "ter", false), 12);
  });
  await t.test("criança de 3 anos na terça (primeira idade paga) paga R$ 24,00", () => {
    assertPreco(precoIngresso(3, "ter", false), 24);
  });
  await t.test("estudante de 3 anos na terça paga R$ 12,00", () => {
    assertPreco(precoIngresso(3, "ter", true), 12);
  });
  await t.test("adulto de 59 anos na terça paga R$ 24,00", () => {
    assertPreco(precoIngresso(59, "ter", false), 24);
  });
  await t.test("o desconto só vale na terça-feira", () => {
    for (const dia of DIAS_SEM_TERCA) {
      assertPreco(precoIngresso(30, dia, false), 30, `dia ${dia}`);
    }
  });
  await t.test("terça é mais barata que qualquer outro dia para o mesmo perfil", () => {
    for (const dia of DIAS_SEM_TERCA) {
      assert.ok(
        precoIngresso(30, "ter", false) < precoIngresso(30, dia, false),
        `ter deveria ser mais barata que ${dia}`
      );
    }
  });
});

test("fronteiras de idade combinadas", async (t) => {
  const casos = [
    // [idade, estudante, dia, esperado]
    [0, false, "sab", 0],
    [2, false, "sab", 0],
    [3, false, "sab", 30],
    [3, true, "sab", 15],
    [17, false, "sab", 30],
    [18, false, "sab", 30],
    [59, false, "sab", 30],
    [60, false, "sab", 15],
    [120, false, "sab", 15],
    [2, false, "ter", 0],
    [3, false, "ter", 24],
    [59, false, "ter", 24],
    [60, false, "ter", 12],
    [120, false, "ter", 12],
  ];
  for (const [idade, estudante, dia, esperado] of casos) {
    await t.test(
      `idade ${idade}, estudante=${estudante}, ${dia} => R$ ${esperado}`,
      () => {
        assertPreco(precoIngresso(idade, dia, estudante), esperado);
      }
    );
  }
});

test("matriz completa de dias e perfis", async (t) => {
  const perfis = [
    { nome: "criança de 1 ano", idade: 1, estudante: false, base: 0 },
    { nome: "estudante de 1 ano", idade: 1, estudante: true, base: 0 },
    { nome: "adulto", idade: 30, estudante: false, base: 30 },
    { nome: "estudante", idade: 20, estudante: true, base: 15 },
    { nome: "idoso", idade: 70, estudante: false, base: 15 },
    { nome: "idoso estudante", idade: 70, estudante: true, base: 15 },
  ];
  for (const dia of DIAS) {
    for (const p of perfis) {
      const esperado = dia === "ter" ? p.base * 0.8 : p.base;
      await t.test(`${p.nome}, ${dia} => R$ ${esperado}`, () => {
        assertPreco(precoIngresso(p.idade, dia, p.estudante), esperado);
      });
    }
  }
});

test("R6: erros de idade", async (t) => {
  await t.test("idade negativa (-1) lança erro", () => {
    assert.throws(() => precoIngresso(-1, "sab", false));
  });
  await t.test("idade muito negativa (-100) lança erro", () => {
    assert.throws(() => precoIngresso(-100, "sab", false));
  });
  await t.test("idade 121 (logo acima do limite) lança erro", () => {
    assert.throws(() => precoIngresso(121, "sab", false));
  });
  await t.test("idade muito alta (1000) lança erro", () => {
    assert.throws(() => precoIngresso(1000, "sab", false));
  });
  await t.test("idade decimal (30.5) lança erro", () => {
    assert.throws(() => precoIngresso(30.5, "sab", false));
  });
  await t.test("idade decimal pequena (0.5) lança erro", () => {
    assert.throws(() => precoIngresso(0.5, "sab", false));
  });
  await t.test("idade NaN lança erro", () => {
    assert.throws(() => precoIngresso(NaN, "sab", false));
  });
  await t.test("idade Infinity lança erro", () => {
    assert.throws(() => precoIngresso(Infinity, "sab", false));
  });
  await t.test("idade -Infinity lança erro", () => {
    assert.throws(() => precoIngresso(-Infinity, "sab", false));
  });
  await t.test("idade como texto numérico ('30') lança erro", () => {
    assert.throws(() => precoIngresso("30", "sab", false));
  });
  await t.test("idade como texto não numérico lança erro", () => {
    assert.throws(() => precoIngresso("abc", "sab", false));
  });
  await t.test("idade undefined lança erro", () => {
    assert.throws(() => precoIngresso(undefined, "sab", false));
  });
  await t.test("idade null lança erro", () => {
    assert.throws(() => precoIngresso(null, "sab", false));
  });
  await t.test("idade booleana lança erro", () => {
    assert.throws(() => precoIngresso(true, "sab", false));
  });
  await t.test("idade como objeto lança erro", () => {
    assert.throws(() => precoIngresso({}, "sab", false));
  });
  await t.test("idade como array lança erro", () => {
    assert.throws(() => precoIngresso([30], "sab", false));
  });
  await t.test("sem argumentos lança erro", () => {
    assert.throws(() => precoIngresso());
  });
  await t.test("idade inválida lança erro em qualquer dia, inclusive terça", () => {
    for (const dia of DIAS) {
      assert.throws(() => precoIngresso(-1, dia, false), `dia ${dia}`);
      assert.throws(() => precoIngresso(121, dia, true), `dia ${dia}`);
    }
  });
});

test("R6: erros de dia da semana", async (t) => {
  await t.test("dia inexistente ('xyz') lança erro", () => {
    assert.throws(() => precoIngresso(30, "xyz", false));
  });
  await t.test("string vazia lança erro", () => {
    assert.throws(() => precoIngresso(30, "", false));
  });
  await t.test("dia com maiúsculas ('SAB') lança erro", () => {
    assert.throws(() => precoIngresso(30, "SAB", false));
  });
  await t.test("dia capitalizado ('Ter') lança erro", () => {
    assert.throws(() => precoIngresso(30, "Ter", false));
  });
  await t.test("nome completo ('terça') lança erro", () => {
    assert.throws(() => precoIngresso(30, "terça", false));
  });
  await t.test("nome completo ('terca') lança erro", () => {
    assert.throws(() => precoIngresso(30, "terca", false));
  });
  await t.test("'sáb' com acento lança erro", () => {
    assert.throws(() => precoIngresso(30, "sáb", false));
  });
  await t.test("dia em inglês ('tue') lança erro", () => {
    assert.throws(() => precoIngresso(30, "tue", false));
  });
  await t.test("dia com espaços (' ter ') lança erro", () => {
    assert.throws(() => precoIngresso(30, " ter ", false));
  });
  await t.test("dia numérico (2) lança erro", () => {
    assert.throws(() => precoIngresso(30, 2, false));
  });
  await t.test("dia undefined lança erro", () => {
    assert.throws(() => precoIngresso(30, undefined, false));
  });
  await t.test("dia null lança erro", () => {
    assert.throws(() => precoIngresso(30, null, false));
  });
  await t.test("dia como objeto lança erro", () => {
    assert.throws(() => precoIngresso(30, {}, false));
  });
  await t.test("dia como array (['ter']) lança erro", () => {
    assert.throws(() => precoIngresso(30, ["ter"], false));
  });
  await t.test("dia inválido lança erro para qualquer idade válida", () => {
    for (const idade of [0, 2, 3, 30, 60, 120]) {
      assert.throws(() => precoIngresso(idade, "xyz", false), `idade ${idade}`);
      assert.throws(() => precoIngresso(idade, "xyz", true), `idade ${idade}`);
    }
  });
  await t.test("criança isenta com dia inválido ainda lança erro", () => {
    assert.throws(() => precoIngresso(1, "xyz", false));
  });
});

test("R6: idade e dia inválidos ao mesmo tempo lançam erro", () => {
  assert.throws(() => precoIngresso(-5, "xyz", false));
  assert.throws(() => precoIngresso(200, "", true));
});

test("os sete dias válidos não lançam erro", () => {
  for (const dia of DIAS) {
    assert.doesNotThrow(() => precoIngresso(30, dia, false), `dia ${dia}`);
  }
});

test("idades válidas nos limites não lançam erro", () => {
  assert.doesNotThrow(() => precoIngresso(0, "sab", false));
  assert.doesNotThrow(() => precoIngresso(120, "sab", false));
});

test("a função é pura: chamadas repetidas dão o mesmo resultado", () => {
  const a = precoIngresso(30, "ter", false);
  const b = precoIngresso(30, "ter", false);
  const c = precoIngresso(30, "ter", false);
  assert.equal(a, b);
  assert.equal(b, c);
});

test("a ordem das chamadas não afeta o resultado", () => {
  assertPreco(precoIngresso(30, "ter", false), 24);
  assertPreco(precoIngresso(30, "sab", false), 30);
  assertPreco(precoIngresso(30, "ter", false), 24);
  assertPreco(precoIngresso(70, "sab", true), 15);
});