const dayjs = require('dayjs');
const customParseFormat = require('dayjs/plugin/customParseFormat');

dayjs.extend(customParseFormat);

function formatearFecha(fechaIso) {
  return dayjs(fechaIso).format('DD/MM/YYYY');
}

function sumarDias(fechaIso, dias) {
  return dayjs(fechaIso).add(dias, 'day').format('YYYY-MM-DD');
}

function esFechaValida(fechaIso) {
  return dayjs(fechaIso, 'YYYY-MM-DD', true).isValid();
}

module.exports = { formatearFecha, sumarDias, esFechaValida };
