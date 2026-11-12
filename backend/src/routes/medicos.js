import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/', async (_solicitud, respuesta) => {
  try {
    const [medicos] = await pool.query(
      'SELECT id, nombre_completo FROM medicos ORDER BY nombre_completo'
    );

    respuesta.json(medicos);
  } catch (error) {
    console.error('Error al consultar médicos:', error.message);
    respuesta.status(500).json({
      error: 'No se pudo consultar la lista de médicos',
    });
  }
});

export default router;