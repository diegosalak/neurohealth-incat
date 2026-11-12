-- Datos ficticios para probar la escala INCAT.
-- Ejecutar una sola vez sobre una base de datos vacía.

USE neurohealth_incat;
START TRANSACTION;

INSERT INTO medicos (nombre_completo)
VALUES
  ('Dra. Laura Méndez'),
  ('Dr. Carlos Rojas');

INSERT INTO pacientes (nombre_completo, identificacion_hc)
VALUES
  ('Ana Torres', 'HC-DEMO-001'),
  ('Luis Pérez', 'HC-DEMO-002'),
  ('María Gómez', 'HC-DEMO-003'),
  ('Jorge Díaz', 'HC-DEMO-004'),
  ('Elena Ruiz', 'HC-DEMO-005');

INSERT INTO evaluaciones_incat (
  paciente_id,
  medico_id,
  fecha_evaluacion,
  puntaje_superior,
  puntaje_inferior,
  firmado_medico_en,
  firmado_paciente_en
)
VALUES
  -- HC-DEMO-001: mejoría progresiva
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-001'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2025-06-10', 5, 4, '2025-06-10 09:00:00', '2025-06-10 09:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-001'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2025-10-10', 3, 3, '2025-10-10 09:00:00', '2025-10-10 09:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-001'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2026-03-10', 2, 2, '2026-03-10 09:00:00', '2026-03-10 09:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-001'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2026-09-10', 2, 1, '2026-09-10 09:00:00', '2026-09-10 09:05:00'
  ),

  -- HC-DEMO-002: empeoramiento en las últimas evaluaciones
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-002'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dr. Carlos Rojas'),
    '2025-06-15', 1, 1, '2025-06-15 10:00:00', '2025-06-15 10:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-002'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dr. Carlos Rojas'),
    '2025-10-15', 1, 1, '2025-10-15 10:00:00', '2025-10-15 10:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-002'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dr. Carlos Rojas'),
    '2026-02-15', 2, 1, '2026-02-15 10:00:00', '2026-02-15 10:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-002'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dr. Carlos Rojas'),
    '2026-10-15', 3, 2, '2026-10-15 10:00:00', '2026-10-15 10:05:00'
  ),

  -- HC-DEMO-003: puntaje estable
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-003'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2025-07-01', 2, 2, '2025-07-01 11:00:00', '2025-07-01 11:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-003'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2025-12-01', 2, 2, '2025-12-01 11:00:00', '2025-12-01 11:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-003'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2026-05-01', 2, 2, '2026-05-01 11:00:00', '2026-05-01 11:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-003'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2026-10-01', 2, 2, '2026-10-01 11:00:00', '2026-10-01 11:05:00'
  ),

  -- HC-DEMO-004: progresión del puntaje
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-004'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dr. Carlos Rojas'),
    '2025-06-20', 0, 1, '2025-06-20 14:00:00', '2025-06-20 14:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-004'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dr. Carlos Rojas'),
    '2025-10-20', 1, 1, '2025-10-20 14:00:00', '2025-10-20 14:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-004'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dr. Carlos Rojas'),
    '2026-03-20', 2, 2, '2026-03-20 14:00:00', '2026-03-20 14:05:00'
  ),
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-004'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dr. Carlos Rojas'),
    '2026-09-20', 3, 3, '2026-09-20 14:00:00', '2026-09-20 14:05:00'
  ),

  -- HC-DEMO-005: una sola evaluación
  (
    (SELECT id FROM pacientes WHERE identificacion_hc = 'HC-DEMO-005'),
    (SELECT id FROM medicos WHERE nombre_completo = 'Dra. Laura Méndez'),
    '2026-08-05', 0, 2, '2026-08-05 15:00:00', '2026-08-05 15:05:00'
  );

COMMIT;

SELECT
  (SELECT COUNT(*) FROM medicos) AS medicos,
  (SELECT COUNT(*) FROM pacientes) AS pacientes,
  (SELECT COUNT(*) FROM evaluaciones_incat) AS evaluaciones;