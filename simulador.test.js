// Run: node --test
// Loads the script inside index.html with a minimal fake page, so there is no copy of the formulas here.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];

function load(year) {
  const nodes = {};
  const node = () => ({
    textContent: '', innerHTML: '', value: '', className: '', hidden: false, dataset: {}, on: {},
    addEventListener(type, fn) { this.on[type] = fn; },
    setAttribute() {}, getAttribute() { return null; }, focus() {}, select() {},
  });
  const document = { getElementById: (id) => (nodes[id] ??= node()), querySelectorAll: () => [], documentElement: node() };
  class FakeDate extends Date { getFullYear() { return year; } }
  const context = {
    document, window: {}, Date: FakeDate,
    localStorage: { getItem: () => null, setItem() {} },
  };
  const exposed = script.replace(
    /\}\)\(\);\s*$/,
    'globalThis.api={get CONFIG(){return CONFIG},TABELAS,parseMoney,dasAnual,inssMensal,irrfMensal,calcularCenarios,cbsIbsNoDas,compararRegimes,selecionarAno};})();'
  );
  vm.runInNewContext(exposed, context);
  return {
    ...context.api,
    nodes,
    submit(receita, folha) {
      nodes.rbt.value = receita;
      nodes.folha.value = folha;
      nodes.formCalculo.on.submit({ preventDefault() {} });
    },
  };
}

const app = load(2026);
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.005, `${actual} != ${expected}`);

test('reads Brazilian and plain amounts', () => {
  assert.equal(app.parseMoney('R$ 600.000,50'), 600000.5);
  assert.equal(app.parseMoney('600.000'), 600000);
  assert.equal(app.parseMoney('600000.50'), 600000.5);
  assert.ok(Number.isNaN(app.parseMoney('-1')));
  assert.ok(Number.isNaN(app.parseMoney('abc')));
});

test('DAS uses the bracket rate minus the deduction', () => {
  near(app.dasAnual(180000, app.CONFIG.anexos.III).tax, 10800);
  near(app.dasAnual(360000, app.CONFIG.anexos.III).tax, 30960);
  near(app.dasAnual(360000, app.CONFIG.anexos.V).tax, 60300);
});

test('DAS brackets meet without a jump, except into the last one', () => {
  for (const table of Object.values(app.CONFIG.anexos)) {
    for (let i = 0; i < table.length - 2; i++) {
      const limit = table[i][0];
      assert.ok(Math.abs(app.dasAnual(limit, table).tax - app.dasAnual(limit + 0.01, table).tax) < 1, `at ${limit}`);
    }
  }
});

test('INSS stops at the ceiling', () => {
  near(app.inssMensal(1621), 178.31);
  near(app.inssMensal(50000), app.CONFIG.tetoInss * 0.11);
});

test('IRRF is zero up to R$ 5,000 and has no reduction above R$ 7,350', () => {
  assert.equal(app.irrfMensal(5000), 0);
  // 10,000 - 932.31 INSS = 9,067.69; x 27.5% - 908.73
  near(app.irrfMensal(10000), 1584.88);
  assert.ok(app.irrfMensal(6000) > 0 && app.irrfMensal(6000) < app.irrfMensal(7350));
});

test('Fator R of exactly 28% is Anexo III', () => {
  assert.equal(app.calcularCenarios(100000, 28000).a.Anexo, 'Anexo III');
  assert.equal(app.calcularCenarios(100000, 27999).a.Anexo, 'Anexo V');
});

test('every scenario adds up to the revenue', () => {
  const result = app.calcularCenarios(600000, 100000);
  for (const s of Object.values(result)) near(s.Tributos + s.Total, 600000);
});

test('totals never exceed the revenue, even when it does not cover the costs', () => {
  for (const [revenue, payroll] of [[15000, 0], [15000, 15000], [60000, 0], [600000, 600000], [4800000, 0]]) {
    for (const a of [app, load(2027)]) {
      const { a: current, v, i } = a.calcularCenarios(revenue, payroll);
      for (const s of [current, v, i]) near(s.Tributos + s.Total, revenue);
    }
  }
  assert.ok(app.calcularCenarios(15000, 15000).a.Lucro < 0);
});

test('Anexo V does not apply when one minimum wage already reaches 28%', () => {
  const limit = (1621 * 12) / 0.28;
  assert.equal(app.calcularCenarios(limit - 1, 0).v.Aplicavel, false);
  assert.equal(app.calcularCenarios(limit + 1, 0).v.Aplicavel, true);
  const low = app.calcularCenarios(60000, 0).i;
  near(low.Folha, 1621 * 12);
  near(low.Das, 3600);
  near(low.Fator, 0.3242);

  const page = load(2026);
  page.submit('60.000,00', '0');
  assert.equal(page.nodes.vDas.textContent, '—');
  assert.match(page.nodes.vAviso.textContent, /32,42%/);
  assert.match(page.nodes.resultado.innerHTML, /Anexo III/);
  assert.doesNotMatch(page.nodes.chartSvg.innerHTML, /Anexo V</);
  page.submit('600.000,00', '100.000,00');
  assert.equal(page.nodes.vAviso.textContent, '');
  assert.match(page.nodes.chartSvg.innerHTML, /Anexo V</);
});

test('does not promise savings when the current situation is already better', () => {
  const page = load(2026);
  page.submit('15.000,00', '0');
  assert.match(page.nodes.resultado.innerHTML, /situação atual já rende mais/);
  assert.doesNotMatch(page.nodes.resultado.innerHTML, /Economia/);
  page.submit('100.000,00', '100.000,00');
  assert.match(page.nodes.resultado.innerHTML, /a receita não cobre/);
});

test('refuses revenue above the Simples Nacional limit', () => {
  const page = load(2026);
  page.submit('4.800.000,01', '0');
  assert.match(page.nodes.erro.textContent, /limite do Simples Nacional/);
  page.submit('4.800.000,00', '0');
  assert.equal(page.nodes.erro.textContent, '');
});

test('opens with the tables of the current year and warns when they are old', () => {
  assert.equal(load(2026).nodes.vigencia.textContent, 'Tabelas de 2026.');
  assert.equal(load(2027).CONFIG.ano, 2027);
  assert.match(load(2027).nodes.vigencia.textContent, /teto do INSS ainda é o de 2026/);
  assert.match(load(2028).nodes.vigencia.textContent, /Estamos em 2028/);
});

const app27 = load(2027);

test('2027 keeps the DAS total up to R$ 3.6 million and lowers it above', () => {
  for (const annex of ['III', 'V']) {
    for (const revenue of [100000, 300000, 600000, 1500000, 3600000]) {
      near(app27.dasAnual(revenue, app27.CONFIG.anexos[annex]).tax, app.dasAnual(revenue, app.CONFIG.anexos[annex]).tax);
    }
    near(
      app.dasAnual(4000000, app.CONFIG.anexos[annex]).tax - app27.dasAnual(4000000, app27.CONFIG.anexos[annex]).tax,
      4000
    );
  }
});

test('CBS and IBS inside the DAS follow the 2027 shares', () => {
  // Anexo III, 600,000: DAS 63,360; CBS 16.41%, IBS 0.19%
  near(app27.cbsIbsNoDas(600000, 'III').cbs, 10397.38);
  near(app27.cbsIbsNoDas(600000, 'III').ibs, 120.38);
  assert.equal(app.cbsIbsNoDas(600000, 'III'), null);
});

test('Anexo III caps ISS at 5% in the fifth bracket and moves the rest', () => {
  // 3,600,000: rate 17.51%; ISS 5.86585%, so 0.86585% moves, 23.20% of it to CBS
  near(app27.cbsIbsNoDas(3600000, 'III').cbs, 630360 * 0.1543 + 3600000 * 0.0086585 * 0.232);
  near(app27.cbsIbsNoDas(2000000, 'III').cbs, 294360 * 0.1543);
});

test('CBS and IBS outside the DAS: same final price for the client', () => {
  const c = app27.compararRegimes(600000, 'III', 0, 0);
  const price = 600000 / 1.105;
  near(c.dentro.total, 63360);
  near(c.fora.cbsIbs, price * 0.105);
  near(c.fora.das, price * 0.1056 * (1 - 0.166));
  near(c.fora.creditoCliente, 600000 - price);
  assert.ok(app27.compararRegimes(600000, 'III', 0.3, 0).fora.total < c.fora.total);
  // purchases of 110,500 carry 10,500 of credit
  near(c.fora.cbsIbs - app27.compararRegimes(600000, 'III', 0, 110500).fora.cbsIbs, 10500);
  assert.equal(app27.compararRegimes(600000, 'III', 0, 5000000).fora.cbsIbs, 0);
});

test('changing the year recalculates with the new minimum wage', () => {
  const page = load(2026);
  page.submit('600.000,00', '100.000,00');
  assert.match(page.nodes.vPL.textContent, /19\.452,00/);
  page.nodes.ano.value = '2027';
  page.nodes.ano.on.change.call(page.nodes.ano);
  assert.match(page.nodes.vPL.textContent, /20\.916,00/);
  assert.match(page.nodes.rResumo.textContent, /a mais por ano/);
});

test('above R$ 3.6 million the page says ISS and IBS are missing', () => {
  const page = load(2027);
  page.submit('4.000.000,00', '1.200.000,00');
  assert.match(page.nodes.resultado.innerHTML, /ISS e o IBS são pagos fora do DAS/);
  assert.match(page.nodes.rResumo.textContent, /não cobre esse caso/);
});
