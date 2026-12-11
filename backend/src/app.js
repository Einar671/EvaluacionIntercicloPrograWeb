const express = require('express');
const cors = require('cors');
const vehiculosRoutes = require('./routes/vehiculos.routes');

const app = express();
app.use(cors());
app.use(express.json({ limit: '20kb' }));
app.get('/health', (req, res) => res.json({ estado: 'ok' }));
app.use('/vehiculos', vehiculosRoutes);
app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada.' }));
app.use((error, req, res, next) => {
  const statusCode = error.statusCode || (error.type === 'entity.parse.failed' ? 400 : 500);
  const mensaje = statusCode === 500 ? 'Error interno del servidor.' : (error.message || 'Solicitud inválida.');
  if (statusCode === 500) console.error(error);
  res.status(statusCode).json({ mensaje });
});

module.exports = app;
