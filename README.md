# Escala INCAT (CIDP / PDIC) · Neurohealth

Prueba piloto para registrar evaluaciones de la escala INCAT y consultar su evolución en el tiempo.

## Objetivo

Construir una aplicación web con frontend, backend y MySQL que reproduzca la plantilla `docs/Escala_INCAT_CIDP.docx`. Cada paciente podrá tener varias evaluaciones, registradas por un médico evaluador.

## Alcance del piloto

- Ejecución local en el computador.
- Uso exclusivo de datos ficticios.
- Ingreso simplificado, sin contraseñas; es una limitación consciente del piloto.
- Las evaluaciones registradas no se editan ni se borran.
- La aplicación es un prototipo académico y no reemplaza la valoración clínica.

## Tecnologías previstas

- MySQL Community Server y MySQL Workbench.
- Node.js, Express, `mysql2` y `dotenv`.
- React, Vite, React Router y Chart.js.

## Estructura prevista

```text
database/   Esquema y datos ficticios para MySQL
backend/    API y lógica de la escala
frontend/   Interfaz para médicos y pacientes
docs/       Plantilla, diagramas y material de exposición
