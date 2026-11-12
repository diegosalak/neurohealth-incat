import { Router } from 'express';
import { pool } from '../db.js';
import { interpretarCambio, validarPuntajes } from '../incat.js';

const router = Router();

router.post('/:id/evaluaciones', async (solicitud, respuesta) => {
  const pacienteId = Number(solicitud.params.id);
  const cuerpo = solicitud.body ?? {};
  const {
    medico_id,
    fecha_evaluacion,
    puntaje_superior,
    puntaje_inferior,
    confirmacion_medico,
    confirmacion_paciente = false,
  } = cuerpo;

  if (!Number.isInteger(pacienteId) || pacienteId < 1) {
    return respuesta.status(400).json({
      error: 'El ID del paciente no es válido',
    });
  }

  if (!Number.isInteger(medico_id) || medico_id < 1) {
    return respuesta.status(400).json({
      error: 'El médico evaluador no es válido',
    });
  }

  if (typeof fecha_evaluacion !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(fecha_evaluacion)) {
    return respuesta.status(400).json({
      error: 'La fecha debe tener el formato AAAA-MM-DD',
    });
  }

  const fechaComprobada = new Date(`${fecha_evaluacion}T00:00:00.000Z`);
  if (
    Number.isNaN(fechaComprobada.getTime()) ||
    fechaComprobada.toISOString().slice(0, 10) !== fecha_evaluacion
  ) {
    return respuesta.status(400).json({
      error: 'La fecha de evaluación no es válida',
    });
  }

  const ahora = new Date();
  const hoy = [
    ahora.getFullYear(),
    String(ahora.getMonth() + 1).padStart(2, '0'),
    String(ahora.getDate()).padStart(2, '0'),
  ].join('-');

  if (fecha_evaluacion > hoy) {
    return respuesta.status(400).json({
      error: 'La fecha de evaluación no puede ser futura',
    });
  }

  const erroresPuntajes = validarPuntajes(
    puntaje_superior,
    puntaje_inferior
  );

  if (erroresPuntajes.length > 0) {
    return respuesta.status(400).json({
      error: erroresPuntajes.join(' '),
    });
  }

  if (confirmacion_medico !== true) {
    return respuesta.status(400).json({
      error: 'El médico debe confirmar la evaluación',
    });
  }

  if (typeof confirmacion_paciente !== 'boolean') {
    return respuesta.status(400).json({
      error: 'La confirmación del paciente debe ser verdadera o falsa',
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

    const [medicos] = await pool.execute(
      'SELECT id FROM medicos WHERE id = ? LIMIT 1',
      [medico_id]
    );

    if (medicos.length === 0) {
      return respuesta.status(404).json({
        error: 'No se encontró el médico evaluador',
      });
    }

    const [resultado] = await pool.execute(
      `INSERT INTO evaluaciones_incat (
        paciente_id,
        medico_id,
        fecha_evaluacion,
        puntaje_superior,
        puntaje_inferior,
        firmado_medico_en,
        firmado_paciente_en
      )
      VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, IF(?, CURRENT_TIMESTAMP, NULL))`,
      [
        pacienteId,
        medico_id,
        fecha_evaluacion,
        puntaje_superior,
        puntaje_inferior,
        confirmacion_paciente,
      ]
    );

    const [nuevasEvaluaciones] = await pool.execute(
      `SELECT
        id,
        paciente_id,
        medico_id,
        fecha_evaluacion,
        puntaje_superior,
        puntaje_inferior,
        puntaje_total,
        firmado_medico_en,
        firmado_paciente_en
      FROM evaluaciones_incat
      WHERE id = ?`,
      [resultado.insertId]
    );

    const evaluacion = nuevasEvaluaciones[0];

    const [anteriores] = await pool.execute(
      `SELECT puntaje_total
       FROM evaluaciones_incat
       WHERE paciente_id = ?
         AND (
           fecha_evaluacion < ?
           OR (fecha_evaluacion = ? AND id < ?)
         )
       ORDER BY fecha_evaluacion DESC, id DESC
       LIMIT 1`,
      [
        pacienteId,
        fecha_evaluacion,
        fecha_evaluacion,
        evaluacion.id,
      ]
    );

    const puntajeAnterior =
      anteriores.length > 0 ? anteriores[0].puntaje_total : null;

    const cambio = interpretarCambio(
      evaluacion.puntaje_total,
      puntajeAnterior
    );

    respuesta.status(201).json({
      ...evaluacion,
      puntaje_anterior: puntajeAnterior,
      cambio: cambio.cambio,
      cambio_significativo: cambio.significativo,
      interpretacion: cambio.interpretacion,
    });
  } catch (error) {
    console.error('Error al registrar evaluación:', error.message);
    respuesta.status(500).json({
      error: 'No se pudo registrar la evaluación',
    });
  }
});

export default router;