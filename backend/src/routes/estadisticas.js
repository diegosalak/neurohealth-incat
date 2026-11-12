import { Router } from 'express';
import { pool } from '../db.js';
import { interpretarCambio } from '../incat.js';

const router = Router();

router.get('/:id/estadisticas', async (solicitud, respuesta) => {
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
      `SELECT id, fecha_evaluacion, puntaje_superior,
              puntaje_inferior, puntaje_total
       FROM evaluaciones_incat
       WHERE paciente_id = ?
       ORDER BY fecha_evaluacion, id`,
      [pacienteId]
    );

    if (evaluaciones.length === 0) {
      return respuesta.json({
        paciente_id: pacienteId,
        numero_evaluaciones: 0,
        periodo_seguimiento_dias: 0,
        linea_base: null,
        ultima_evaluacion: null,
        cambio_frente_a_linea_base: null,
        mejor_puntaje: null,
        peor_puntaje: null,
        numero_mejorias_significativas: 0,
        numero_empeoramientos_significativos: 0,
        serie: [],
        cambios: [],
      });
    }

    const primera = evaluaciones[0];
    const ultima = evaluaciones[evaluaciones.length - 1];
    const totalPrimero = Number(primera.puntaje_total);
    const totalUltimo = Number(ultima.puntaje_total);

    const periodoDias = Math.round(
      (Date.parse(`${ultima.fecha_evaluacion}T00:00:00Z`) -
        Date.parse(`${primera.fecha_evaluacion}T00:00:00Z`)) /
        86_400_000
    );

    const cambios = evaluaciones.slice(1).map((actual, indice) => {
      const anterior = evaluaciones[indice];
      const interpretacion = interpretarCambio(
        Number(actual.puntaje_total),
        Number(anterior.puntaje_total)
      );

      return {
        fecha_anterior: anterior.fecha_evaluacion,
        fecha_evaluacion: actual.fecha_evaluacion,
        puntaje_anterior: Number(anterior.puntaje_total),
        puntaje_actual: Number(actual.puntaje_total),
        cambio: interpretacion.cambio,
        significativo: interpretacion.significativo,
        interpretacion: interpretacion.interpretacion,
      };
    });

    const puntajes = evaluaciones.map((evaluacion) =>
      Number(evaluacion.puntaje_total)
    );

    respuesta.json({
      paciente_id: pacienteId,
      numero_evaluaciones: evaluaciones.length,
      periodo_seguimiento_dias: periodoDias,
      linea_base: {
        fecha: primera.fecha_evaluacion,
        puntaje: totalPrimero,
      },
      ultima_evaluacion: {
        fecha: ultima.fecha_evaluacion,
        puntaje: totalUltimo,
      },
      cambio_frente_a_linea_base: interpretarCambio(
        totalUltimo,
        totalPrimero
      ),
      mejor_puntaje: Math.min(...puntajes),
      peor_puntaje: Math.max(...puntajes),
      numero_mejorias_significativas: cambios.filter(
        (cambio) => cambio.cambio < 0
      ).length,
      numero_empeoramientos_significativos: cambios.filter(
        (cambio) => cambio.cambio > 0
      ).length,
      serie: evaluaciones.map((evaluacion) => ({
        fecha: evaluacion.fecha_evaluacion,
        puntaje_superior: Number(evaluacion.puntaje_superior),
        puntaje_inferior: Number(evaluacion.puntaje_inferior),
        puntaje_total: Number(evaluacion.puntaje_total),
      })),
      cambios,
    });
  } catch (error) {
    console.error('Error al calcular estadísticas:', error.message);
    respuesta.status(500).json({
      error: 'No se pudieron calcular las estadísticas',
    });
  }
});

export default router;