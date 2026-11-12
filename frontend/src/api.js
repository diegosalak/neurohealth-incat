async function solicitar(ruta, opciones = {}) {
  const respuesta = await fetch(ruta, {
    ...opciones,
    headers: {
      'Content-Type': 'application/json',
      ...opciones.headers,
    },
  });

  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    throw new Error(datos?.error ?? 'Ocurrió un error al consultar la API');
  }

  return datos;
}

export function obtenerDefinicionIncat() {
  return solicitar('/api/incat/definicion');
}

export function obtenerMedicos() {
  return solicitar('/api/medicos');
}

export function obtenerPacientes() {
  return solicitar('/api/pacientes');
}

export function obtenerPaciente(id) {
  return solicitar(`/api/pacientes/${id}`);
}

export function buscarPaciente(identificacion) {
  const consulta = new URLSearchParams({ identificacion });
  return solicitar(`/api/pacientes/buscar?${consulta}`);
}

export function obtenerEvaluaciones(id) {
  return solicitar(`/api/pacientes/${id}/evaluaciones`);
}

export function obtenerEstadisticas(id) {
  return solicitar(`/api/pacientes/${id}/estadisticas`);
}

export function registrarEvaluacion(id, datos) {
  return solicitar(`/api/pacientes/${id}/evaluaciones`, {
    method: 'POST',
    body: JSON.stringify(datos),
  });
}