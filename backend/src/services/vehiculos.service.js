const repository = require('../repositories/vehiculos.repository');
const { calcularImpuesto, calcularCodigoRevision } = require('./vehiculos.rules');

class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

class VehiculosService {
  listar() {
    return repository.listar();
  }

  crear(datos) {
    const { placa, propietario, marca, fabricacion, valor_comercial } = datos ?? {};
    if (typeof placa !== 'string' || !placa.trim() || placa.trim()[3] !== '-') {
      throw new AppError('La placa debe contener un guion en la cuarta posición.');
    }
    if (typeof propietario !== 'string' || !propietario.trim()) {
      throw new AppError('El propietario es obligatorio.');
    }
    if (typeof marca !== 'string' || !marca.trim()) {
      throw new AppError('La marca es obligatoria.');
    }
    if (!Number.isInteger(fabricacion) || fabricacion < 1886 || fabricacion > new Date().getFullYear()) {
      throw new AppError('El año de fabricación debe ser un entero válido.');
    }
    if (typeof valor_comercial !== 'number' || !Number.isFinite(valor_comercial) || valor_comercial < 0) {
      throw new AppError('El valor comercial debe ser un número no negativo.');
    }

    const placaNormalizada = placa.trim().toUpperCase();
    if (repository.buscarPorPlaca(placaNormalizada)) {
      throw new AppError('Ya existe un vehículo registrado con esa placa.', 409);
    }

    const vehiculo = {
      placa: placaNormalizada,
      propietario,
      marca: marca.trim(),
      fabricacion,
      valor_comercial,
      impuesto: calcularImpuesto({ marca, fabricacion, valor_comercial }),
      codigo_revision: calcularCodigoRevision({ placa: placaNormalizada, propietario, fabricacion }),
    };

    try {
      return repository.crear(vehiculo);
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT_PRIMARYKEY' || error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
        throw new AppError('Ya existe un vehículo registrado con esa placa.', 409);
      }
      throw error;
    }
  }
}

module.exports = { VehiculosService: new VehiculosService(), AppError };
