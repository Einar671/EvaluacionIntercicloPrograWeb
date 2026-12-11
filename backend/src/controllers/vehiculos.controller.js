const { VehiculosService } = require('../services/vehiculos.service');

function listar(req, res, next) {
  try {
    res.json(VehiculosService.listar());
  } catch (error) {
    next(error);
  }
}

function crear(req, res, next) {
  try {
    res.status(201).json(VehiculosService.crear(req.body));
  } catch (error) {
    next(error);
  }
}

module.exports = { listar, crear };
