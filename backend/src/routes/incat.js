import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/pacientes/:id/evaluaciones', async (solicitud, respuesta) => {
  const pacienteId = Number(solicitud.params.id);

  if (!Number.isInteger(pacienteId) || pacienteId < 1) {
    return respuesta.status(400).json({
      error: 'El ID del paciente no es válido',
    });
  }

  try {
    const [pacientes] = await pool.execute(
      'SELECT id FROM pacientes WHERE id = ? LIMIT 1',
      [pacienteId]
    );

    if (pacientes.length === 0) {
      return respuesta.status(404).json({
        error: 'No se encontró el paciente',
      });
    }

    const [evaluaciones] = await pool.execute(
      `WITH evaluaciones_ordenadas AS (
        SELECT
          e.id,
          e.paciente_id,
          e.fecha_evaluacion,
          e.puntaje_superior,
          e.puntaje_inferior,
          e.puntaje_total,
          e.firmado_medico_en,
          e.firmado_paciente_en,
          m.nombre_completo AS medico_evaluador,
          LAG(e.puntaje_total) OVER (
            PARTITION BY e.paciente_id
            ORDER BY e.fecha_evaluacion, e.id
          ) AS puntaje_anterior
        FROM evaluaciones_incat AS e
        JOIN medicos AS m ON m.id = e.medico_id
        WHERE e.paciente_id = ?
      )
      SELECT
        id,
        fecha_evaluacion,
        puntaje_superior,
        puntaje_inferior,
        puntaje_total,
        puntaje_anterior,
        CASE
          WHEN puntaje_anterior IS NULL THEN NULL
          ELSE puntaje_total - puntaje_anterior
        END AS cambio,
        CASE
          WHEN puntaje_anterior IS NOT NULL
            AND puntaje_total <> puntaje_anterior THEN TRUE
          ELSE FALSE
        END AS cambio_significativo,
        CASE
          WHEN puntaje_anterior IS NULL THEN 'Sin evaluación previa'
          WHEN puntaje_total > puntaje_anterior THEN 'Empeoramiento'
          WHEN puntaje_total < puntaje_anterior THEN 'Mejoría'
          ELSE 'Sin cambio'
        END AS interpretacion,
        medico_evaluador,
        firmado_medico_en,
        firmado_paciente_en
      FROM evaluaciones_ordenadas
      ORDER BY fecha_evaluacion, id`,
      [pacienteId]
    );

    respuesta.json(evaluaciones);
  } catch (error) {
    console.error('Error al consultar evaluaciones:', error.message);
    respuesta.status(500).json({
      error: 'No se pudo consultar el historial de evaluaciones',
    });
  }
});

export default router;