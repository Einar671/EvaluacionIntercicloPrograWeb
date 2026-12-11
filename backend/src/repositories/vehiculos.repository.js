const db = require('../config/database');

class VehiculosRepository {
  listar() {
    return db.prepare(`
      SELECT placa, propietario, marca, fabricacion, valor_comercial, impuesto, codigo_revision
      FROM vehiculos ORDER BY creado_en DESC, placa ASC
    `).all();
  }

  buscarPorPlaca(placa) {
    return db.prepare('SELECT placa FROM vehiculos WHERE placa = ?').get(placa);
  }

  crear(vehiculo) {
    db.prepare(`
      INSERT INTO vehiculos (placa, propietario, marca, fabricacion, valor_comercial, impuesto, codigo_revision)
      VALUES (@placa, @propietario, @marca, @fabricacion, @valor_comercial, @impuesto, @codigo_revision)
    `).run(vehiculo);
    return vehiculo;
  }
}

module.exports = new VehiculosRepository();
