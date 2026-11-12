-- Usuario local que utilizará el backend.
-- El marcador de contraseña no es una contraseña real.
CREATE USER IF NOT EXISTS 'neurohealth_app'@'localhost'
  IDENTIFIED BY 'REEMPLAZAR_EN_WORKBENCH';

-- Puede consultar médicos y pacientes.
GRANT SELECT
  ON neurohealth_incat.medicos
  TO 'neurohealth_app'@'localhost';

GRANT SELECT
  ON neurohealth_incat.pacientes
  TO 'neurohealth_app'@'localhost';

-- Puede consultar y registrar evaluaciones.
GRANT SELECT, INSERT
  ON neurohealth_incat.evaluaciones_incat
  TO 'neurohealth_app'@'localhost';
 
SHOW GRANTS FOR 'neurohealth_app'@'localhost';