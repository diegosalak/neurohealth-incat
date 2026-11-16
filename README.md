# Neurohealth INCAT

## Propósito

Este proyecto es un prototipo local para registrar evaluaciones de la escala INCAT y consultar su evolución en el tiempo. La aplicación incluye una interfaz para el profesional y una vista de consulta con códigos de demostración para pacientes. Se utilizan únicamente datos ficticios; no es un sistema clínico ni reemplaza la valoración de un profesional de salud.

## Tecnologías

- **Base de datos:** MySQL.
- **Backend:** Node.js, Express, mysql2 y dotenv.
- **Frontend:** React, Vite y React Router.
- **Pruebas de reglas:** Node.js Test Runner (`node --test`).
- **Gráfica:** SVG y CSS, sin dependencia de una biblioteca de gráficos.

## Carpetas

- `database/`: scripts SQL para crear el esquema (`01_esquema.sql`), configurar el usuario de la aplicación (`02_usuario_app.sql`), cargar registros ficticios (`03_datos_prueba.sql`) y el modelo EER (`neurohealth_incat.mwb`).
- `backend/`: API y lógica INCAT. `src/server.js` configura Express; `src/db.js` abre el pool de conexiones MySQL; `src/incat.js` contiene la definición, validación y cálculo de la escala; `src/routes/` agrupa los endpoints de médicos, pacientes, evaluaciones e indicadores; `src/incat.test.js` prueba las reglas de puntaje y cambio.
- `frontend/`: aplicación React. `src/api.js` centraliza las llamadas al backend; `src/pages/` contiene la portada, el panel médico, la vista de evolución y el portal de consulta; los archivos CSS definen el diseño adaptable.

## Funcionalidades

- Listar médicos y pacientes, buscar pacientes y consultar su historial.
- Registrar evaluaciones con puntajes superior e inferior de 0 a 5. El total se calcula en la base de datos.
- Consultar la línea base, la última evaluación, las diferencias entre evaluaciones y una gráfica temporal.
- Consultar resultados mediante identificaciones HC ficticias.

El cambio se interpreta según la regla codificada en el prototipo: una variación de un punto o más se marca como significativa. Esta lógica requiere validación clínica antes de cualquier uso asistencial.

## Ejecución local

Requisitos: Node.js, MySQL Server y MySQL Workbench. Primero, ejecutar en Workbench los scripts SQL en este orden: `01_esquema.sql`, `02_usuario_app.sql` (reemplazando el marcador de contraseña por una clave local) y `03_datos_prueba.sql`. Configurar `backend/.env` a partir de `backend/.env.example`; no subir `.env` al repositorio.

En una terminal, iniciar el backend:

```powershell
Set-Location .\backend
npm install
npm run dev
```

En otra terminal, iniciar el frontend:

```powershell
Set-Location .\frontend
npm install
npm run dev
```

Vite reenvía las llamadas `/api` al backend local en el puerto 3001. La dirección del frontend se muestra en la terminal de Vite.

Para ejecutar las pruebas unitarias del backend:

```powershell
Set-Location .\backend
node --test src/incat.test.js
```

## Alcance y limitaciones

El ingreso es simplificado: no hay autenticación ni control de acceso, y la identificación HC solo localiza un registro de demostración. Las evaluaciones registradas no cuentan con funciones de edición o eliminación. La configuración actual está orientada a ejecución local; todavía no incluye contenedores ni despliegue. No introducir datos de salud reales.
