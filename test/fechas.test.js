const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { formatearFecha, sumarDias, esFechaValida } = require('../src/fechas');

describe('fechas', () => {
  it('formatea una fecha ISO a DD/MM/YYYY', () => {
    assert.equal(formatearFecha('2026-12-27'), '27/12/2026');
  });

  it('suma dias correctamente a una fecha ISO', () => {
    assert.equal(sumarDias('2026-12-27', 5), '2027-01-01');
  });

  it('marca como válida una fecha correctamente', () => {
    assert.equal(esFechaValida('2026-12-27'), true);
  });

  it('marca como inválida una fecha correctamente', () => {
    assert.equal(esFechaValida('8223-34-34'), false);
    assert.equal(esFechaValida('texto aleatorio'), false);
  });
});
