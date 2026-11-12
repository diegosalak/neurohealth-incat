import express from 'express';
import { pool } from './db.js';
import { definicionIncat } from './incat.js';
import medicosRouter from './routes/medicos.js';
import pacientesRouter from './routes/pacientes.js';
import incatRouter from './routes/incat.js';
import evaluacionesRouter from './routes/evaluaciones.js';
import estadisticasRouter from './routes/estadisticas.js';

const app = express();
const puerto = Number(process.env.PORT || 3001);

app.use(express.json());
app.use('/api', incatRouter);
app.use('/api/medicos', medicosRouter);
app.use('/api/pacientes', pacientesRouter);
app.use('/api/pacientes', evaluacionesRouter);
app.use('/api/pacientes', estadisticasRouter);
app.get('/api/incat/definicion', (_solicitud, respuesta) => {
  respuesta.json(definicionIncat);
});
app.get('/api/salud', async (_solicitud, respuesta) => {
  try {
    await pool.query('SELECT 1');
    respuesta.json({
      estado: 'ok',
      mensaje: 'API y conexión a MySQL funcionando',
    });
  } catch (error) {
    console.error('Error al conectar con MySQL:', error.message);
    respuesta.status(500).json({
      estado: 'error',
      mensaje: 'No se pudo conectar a la base de datos',
    });
  }
});

app.listen(puerto, () => {
  console.log(`Backend disponible en http://localhost:${puerto}`);
});