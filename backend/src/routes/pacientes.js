import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/', async (_solicitud, respuesta) => {
  try {
    const [pacientes] = await pool.query(`
      SELECT
        p.id,
        p.nombre_completo,
        p.identificacion_hc,
        COUNT(e.id) AS numero_evaluaciones,
        (
          SELECT ultima.puntaje_total
          FROM evaluaciones_incat AS ultima
          WHERE ultima.paciente_id = p.id
          ORDER BY ultima.fecha_evaluacion DESC, ultima.id DESC
          LIMIT 1
        ) AS ultimo_puntaje,
        (
          SELECT ultima.fecha_evaluacion
          FROM evaluaciones_incat AS ultima
          WHERE ultima.paciente_id = p.id
          ORDER BY ultima.fecha_evaluacion DESC, ultima.id DESC
          LIMIT 1
        ) AS fecha_ultima_evaluacion
      FROM pacientes AS p
      LEFT JOIN evaluaciones_incat AS e ON e.paciente_id = p.id
      GROUP BY p.id, p.nombre_completo, p.identificacion_hc
      ORDER BY p.nombre_completo
    `);

    respuesta.json(pacientes);
  } catch (error) {
    console.error('Error al consultar pacientes:', error.message);
    respuesta.status(500).json({
      error: 'No se pudo consultar la lista de pacientes',
    });
  }
});

router.get('/buscar', async (solicitud, respuesta) => {
  const identificacion = solicitud.query.identificacion?.trim();

  if (!identificacion) {
    return respuesta.status(400).json({
      error: 'Debes indicar la Identificación / HC',
    });
  }

  try {
    const [pacientes] = await pool.execute(
      `SELECT id, nombre_completo, identificacion_hc
       FROM pacientes
       WHERE identificacion_hc = ?
       LIMIT 1`,
      [identificacion]
    );

    if (pacientes.length === 0) {
      return respuesta.status(404).json({
        error: 'No se encontró un paciente con esa Identificación / HC',
      });
    }

    respuesta.json(pacientes[0]);
  } catch (error) {
    console.error('Error al buscar paciente:', error.message);
    respuesta.status(500).json({
      error: 'No se pudo buscar el paciente',
    });
  }
});

router.get('/:id', async (solicitud, respuesta) => {
  const id = Number(solicitud.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return respuesta.status(400).json({
      error: 'El ID del paciente no es válido',
    });
  }

  try {
    const [pacientes] = await pool.execute(
      `SELECT id, nombre_completo, identificacion_hc
       FROM pacientes
       WHERE id = ?
       LIMIT 1`,
      [id]
    );

    if (pacientes.length === 0) {
      return respuesta.status(404).json({
        error: 'No se encontró el paciente',
      });
    }

    respuesta.json(pacientes[0]);
  } catch (error) {
    console.error('Error al consultar paciente:', error.message);
    respuesta.status(500).json({
      error: 'No se pudo consultar el paciente',
    });
  }
});

export default router;