const dayjs = require('dayjs');

function formatearFecha(fechaIso) {
  return dayjs(fechaIso).format('DD/MM/YYYY');
}

function sumarDias(fechaIso, dias) {
  return dayjs(fechaIso).add(dias, 'day').format('YYYY-MM-DD');
}

module.exports = { formatearFecha, sumarDias };
