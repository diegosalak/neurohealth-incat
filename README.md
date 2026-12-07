# Neurohealth INCAT

## Descripción

Prototipo web local para registrar evaluaciones de la escala INCAT y consultar el historial y la evolución de los puntajes. Incluye un módulo de consulta para el profesional y un portal de demostración para pacientes.

Se utilizan únicamente datos ficticios. El prototipo no incluye autenticación y no debe utilizarse con información clínica real ni como reemplazo de una valoración profesional.

## Tecnologías

- **Base de datos:** MySQL Community Server.
- **Backend:** Node.js, Express, mysql2 y dotenv.
- **Frontend:** React, Vite y React Router.
- **Pruebas de lógica:** Node.js Test Runner.
- **Gráfica:** SVG y CSS.

## Estructura del repositorio

- **database/**: scripts SQL para crear el esquema, configurar el usuario de aplicación, cargar datos ficticios y el modelo EER de MySQL Workbench.
- **backend/**: API y lógica INCAT. **src/server.js** inicia Express; **src/db.js** configura el pool MySQL; **src/incat.js** contiene la definición y reglas de cálculo; **src/routes/** contiene las rutas para médicos, pacientes, evaluaciones y estadísticas; **src/incat.test.js** prueba las reglas de la escala.
- **frontend/**: interfaz React. **src/api.js** reúne las llamadas HTTP al backend; **src/pages/** contiene la portada, el panel médico y el portal de consulta; **vite.config.js** configura Vite y el proxy de desarrollo.
- **README.md**: instrucciones de instalación y ejecución.
- **.gitignore**: excluye archivos locales como **.env**, **node_modules/** y **dist/**.

## Requisitos para Windows

Descarga e instala:

1. **Git for Windows**, para clonar el repositorio: [git-scm.com/downloads](https://git-scm.com/downloads).
2. **Node.js 22.12 o posterior**; se recomienda una versión LTS. npm se instala junto con Node.js: [nodejs.org/en/download](https://nodejs.org/en/download/). La versión de Vite usada en este proyecto requiere Node.js 20.19+ o 22.12+.
3. **MySQL Community Server 8.0.16 o posterior**: [dev.mysql.com/downloads/mysql](https://dev.mysql.com/downloads/mysql/). El esquema usa restricciones CHECK; MySQL aplica estas restricciones a partir de 8.0.16.
4. **MySQL Workbench**, para ejecutar los scripts SQL y abrir el diagrama EER: [dev.mysql.com/downloads/workbench](https://dev.mysql.com/downloads/workbench/).
5. Un navegador web actualizado.

**Opcional:** Visual Studio Code u otro editor para modificar archivos.

## Descargar el repositorio

Si el repositorio está configurado como privado, la cuenta de GitHub debe tener acceso antes de clonarlo.

En PowerShell:

~~~powershell
git clone https://github.com/diegosalak/neurohealth-incat.git
Set-Location .\neurohealth-incat
~~~

## Preparar MySQL

1. Inicia el servicio de MySQL Server y confirma que acepte conexiones locales en el puerto **3306**.
2. Abre una conexión local en MySQL Workbench.
3. Ejecuta **database/01_esquema.sql** para crear la base de datos y sus tablas.
4. Abre **database/02_usuario_app.sql**. Reemplaza el texto **REEMPLAZAR_EN_WORKBENCH** por una contraseña local para el usuario de la aplicación y ejecuta el script. Usa esa misma contraseña en el archivo **backend/.env**. No guardes ni subas una contraseña real en el repositorio; conserva el marcador en el archivo SQL versionado.
5. Ejecuta **database/03_datos_prueba.sql** una sola vez para cargar médicos, pacientes y evaluaciones ficticias.

El script de datos agrega registros y no está diseñado para ejecutarse repetidamente sobre la misma base.

## Configurar el backend

Desde la raíz del repositorio, en PowerShell:

~~~powershell
Set-Location .\backend
Copy-Item .env.example .env
~~~

Abre **backend/.env** y revisa sus valores. La contraseña debe coincidir con la que configuraste para el usuario MySQL:

- **DB_HOST**: dirección local de MySQL; en el ejemplo, **127.0.0.1**.
- **DB_PORT**: puerto de MySQL; en el ejemplo, **3306**.
- **DB_USER**: usuario de la aplicación; en el ejemplo, **neurohealth_app**.
- **DB_PASSWORD**: contraseña local que configuraste.
- **DB_NAME**: nombre de la base; en el ejemplo, **neurohealth_incat**.
- **PORT**: puerto del backend; en el ejemplo, **3001**.

El archivo **.env** es local y está excluido de Git. No incluyas contraseñas en capturas, commits ni mensajes.

## Instalar dependencias e iniciar la aplicación

Después de clonar el proyecto, abre dos terminales de PowerShell desde la raíz.

**Terminal 1: backend**

~~~powershell
Set-Location .\backend
npm install
npm run dev
~~~

El backend queda escuchando normalmente en **http://localhost:3001**.

**Terminal 2: frontend**

~~~powershell
Set-Location .\frontend
npm install
npm run dev
~~~

Abre en el navegador la dirección **Local** que Vite muestra en la terminal; normalmente es **http://localhost:5173**. Mantén abiertas ambas terminales mientras uses la aplicación.

Durante el desarrollo, Vite reenvía las solicitudes que empiezan por **/api** al backend local en el puerto 3001.

## Comprobación y pruebas

- Estado de la API y conexión MySQL: abre **http://localhost:3001/api/salud**. Una respuesta con **"estado":"ok"** indica que el backend pudo consultar MySQL.
- Pruebas de reglas INCAT:

~~~powershell
Set-Location .\backend
node --test src/incat.test.js
~~~

- Revisión del frontend:

~~~powershell
Set-Location .\frontend
npm run lint
npm run build
~~~

## Funcionamiento general

El frontend envía solicitudes HTTP a las rutas de Express. El backend valida los datos, ejecuta consultas parametrizadas usando el pool de **mysql2** y devuelve respuestas JSON. MySQL conserva los registros y aplica restricciones del esquema, incluida la validación del rango de puntajes y el cálculo del puntaje total.

## Limitaciones y seguridad

- La ejecución descrita es local; el proyecto no incluye contenedores Docker ni instrucciones de despliegue.
- La identificación HC de demostración permite localizar un registro, pero no autentica la identidad del usuario.
- Se usan datos ficticios. No ingreses datos de salud reales.
- La regla de interpretación de cambios es lógica del prototipo y debe validarse con profesionales antes de cualquier uso clínico.

