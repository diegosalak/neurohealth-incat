CREATE DATABASE IF NOT EXISTS neurohealth_incat
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE neurohealth_incat;

CREATE TABLE medicos (
  id INT NOT NULL AUTO_INCREMENT,
  nombre_completo VARCHAR(150) NOT NULL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE pacientes (
  id INT NOT NULL AUTO_INCREMENT,
  nombre_completo VARCHAR(150) NOT NULL,
  identificacion_hc VARCHAR(30) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT uq_pacientes_identificacion_hc
    UNIQUE (identificacion_hc)
) ENGINE = InnoDB;

CREATE TABLE evaluaciones_incat (
  id INT NOT NULL AUTO_INCREMENT,
  paciente_id INT NOT NULL,
  medico_id INT NOT NULL,
  fecha_evaluacion DATE NOT NULL,
  puntaje_superior TINYINT NOT NULL,
  puntaje_inferior TINYINT NOT NULL,

  puntaje_total TINYINT
    GENERATED ALWAYS AS (puntaje_superior + puntaje_inferior) STORED,

  firmado_medico_en DATETIME NOT NULL,
  firmado_paciente_en DATETIME NULL,

  PRIMARY KEY (id),

  INDEX idx_paciente_fecha (paciente_id, fecha_evaluacion, id),

  CONSTRAINT fk_evaluacion_paciente
    FOREIGN KEY (paciente_id) REFERENCES pacientes (id),

  CONSTRAINT fk_evaluacion_medico
    FOREIGN KEY (medico_id) REFERENCES medicos (id),

  CONSTRAINT chk_puntaje_superior
    CHECK (puntaje_superior BETWEEN 0 AND 5),

  CONSTRAINT chk_puntaje_inferior
    CHECK (puntaje_inferior BETWEEN 0 AND 5)
) ENGINE = InnoDB;