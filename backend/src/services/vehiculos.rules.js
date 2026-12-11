function calcularImpuesto({ marca, fabricacion, valor_comercial }) {
  const impuestoBase = valor_comercial * 0.025;
  const ajusteAntiguedad = fabricacion < 2010 ? impuestoBase * 0.10 : 0;
  const ajusteMarca = /^[aeiouáéíóú]/i.test(marca.trim()) ? 30 : 0;
  return Math.max(0, Math.round((impuestoBase + ajusteAntiguedad - ajusteMarca) * 100) / 100);
}

function calcularCodigoRevision({ placa, propietario, fabricacion }) {
  return `${placa.slice(0, 3)}${propietario.trim().length}${String(fabricacion).slice(-1)}`;
}

module.exports = { calcularImpuesto, calcularCodigoRevision };
