const test = require('node:test');
const assert = require('node:assert/strict');
const { calcularImpuesto, calcularCodigoRevision } = require('../src/services/vehiculos.rules');

test('calcula impuesto y código del ejemplo de la consigna', () => {
  const datos = { placa: 'ABC-123', propietario: 'Ana Perez', marca: 'Audi', fabricacion: 2009, valor_comercial: 10000 };
  assert.equal(calcularImpuesto(datos), 245);
  assert.equal(calcularCodigoRevision(datos), 'ABC99');
});

test('recorta espacios exteriores del propietario, cuenta los internos y resta por vocal ignorando mayúsculas', () => {
  const datos = { placa: 'XYZ-9', propietario: '  Ana  Perez  ', marca: 'eXample', fabricacion: 2020, valor_comercial: 2000 };
  assert.equal(calcularCodigoRevision(datos), 'XYZ100');
  assert.equal(calcularImpuesto(datos), 20);
});

test('el impuesto nunca es negativo y queda redondeado a dos decimales', () => {
  assert.equal(calcularImpuesto({ marca: 'Audi', fabricacion: 2020, valor_comercial: 1 }), 0);
  assert.equal(calcularImpuesto({ marca: 'Toyota', fabricacion: 2020, valor_comercial: 123.45 }), 3.09);
});
