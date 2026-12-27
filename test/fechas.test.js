const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { formatearFecha, sumarDias } = require('../src/fechas');

describe('fechas', () => {
  it('formatea una fecha ISO a DD/MM/YYYY', () => {
    assert.equal(formatearFecha('2026-12-27'), '27/12/2026');
  });

  it('suma dias correctamente a una fecha ISO', () => {
    assert.equal(sumarDias('2026-12-27', 5), '2027-01-01');
  });
});
