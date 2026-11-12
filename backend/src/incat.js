export const definicionIncat = {
  titulo: 'ESCALA INCAT (CIDP / PDIC)',
  subtitulo: 'Formulario de Evaluación Funcional Clínica',
  secciones: [
    {
      id: 'superior',
      titulo: 'I. DISCAPACIDAD EN EXTREMIDADES SUPERIORES (BRAZOS Y MANOS)',
      instrucciones:
        'Instrucciones para miembros superiores: Evalúe síntomas y la capacidad del paciente para realizar las siguientes actividades cotidianas:',
      actividades: [
        'Usar cremalleras/botones',
        'Lavarse o cepillarse el pelo',
        'Usar cuchillo y tenedor al mismo tiempo',
        'Manipular monedas pequeñas.',
      ],
      indicacion: 'Seleccione la opción que mejor describa su estado actual.',
      opciones: [
        {
          valor: 0,
          titulo: 'Sin problemas',
          descripcion:
            'No presenta síntomas ni dificultades en las extremidades superiores.',
        },
        {
          valor: 1,
          titulo: 'Síntomas menores',
          descripcion:
            'Presenta síntomas en uno o ambos brazos (ej. parestesias, debilidad leve), pero no afectan ninguna de las funciones mencionadas.',
        },
        {
          valor: 2,
          titulo: 'Discapacidad moderada',
          descripcion:
            'Los síntomas en uno o ambos brazos afectan, pero no impiden realizar ninguna de las funciones mencionadas.',
        },
        {
          valor: 3,
          titulo: 'Discapacidad moderadamente grave',
          descripcion:
            'Los síntomas en uno o ambos brazos impiden realizar 1 o 2 de las funciones mencionadas.',
        },
        {
          valor: 4,
          titulo: 'Discapacidad grave',
          descripcion:
            'Los síntomas en uno o ambos brazos impiden realizar todas 3 o 4 las funciones cotidianas mencionadas, pero aún conserva algunos movimientos voluntarios útiles.',
        },
        {
          valor: 5,
          titulo: 'Discapacidad total',
          descripcion:
            'Incapacidad absoluta para utilizar cualquiera de los dos brazos para cualquier movimiento voluntario útil.',
        },
      ],
      etiquetaPuntaje: 'PUNTUACIÓN DE EXTREMIDADES SUPERIORES (0 a 5)',
    },
    {
      id: 'inferior',
      titulo: 'II. DISCAPACIDAD EN EXTREMIDADES INFERIORES (PIERNAS Y MARCHA)',
      instrucciones:
        'Instrucciones para miembros inferiores: Evalúe la marcha y la necesidad de asistencia técnica o humana en superficies planas. Seleccione la opción correspondiente.',
      opciones: [
        {
          valor: 0,
          titulo: 'Marcha no afectada',
          descripcion: 'Camina con total normalidad.',
        },
        {
          valor: 1,
          titulo: 'Marcha afectada pero camina independiente fuera de la casa',
          descripcion:
            'La marcha alterada, pero el paciente camina de forma independiente en superficies planas sin necesidad de bastón, andador o ayuda humana.',
        },
        {
          valor: 2,
          titulo: 'Requiere apoyo unilateral para la marcha fuera de casa',
          descripcion:
            'Necesita de manera habitual un dispositivo de asistencia (un bastón, una muleta o el apoyo de un brazo humano) para caminar en superficies planas.',
        },
        {
          valor: 3,
          titulo: 'Requiere apoyo bilateral fuera de casa',
          descripcion:
            'Necesita de manera habitual dos dispositivos de asistencia (dos bastones, dos muletas, un andador o el apoyo de dos brazos humanos) para caminar en superficies planas.',
        },
        {
          valor: 4,
          titulo: 'Dependiente de silla de ruedas (asistido)',
          descripcion:
            'Habitualmente utiliza silla de ruedas para desplazarse fuera de casa, pero es capaz de ponerse de pie y dar unos pocos pasos con ayuda de otra persona o un andador.',
        },
        {
          valor: 5,
          titulo: 'Dependiente absoluto de silla de ruedas',
          descripcion:
            'Confinado a la silla de ruedas o cama de forma permanente. Incapaz de ponerse de pie o caminar, incluso con ayuda.',
        },
      ],
      etiquetaPuntaje: 'PUNTUACIÓN DE EXTREMIDADES INFERIORES (0 a 5)',
    },
  ],
  calculo:
    'Puntuación Sup. (___ / 5) + Puntuación Inf. (___ / 5) = PUNTUACIÓN TOTAL: ______ / 10',
  notaClinica:
    'Nota clínica: Un cambio de ≥ 1 punto en la puntuación total consolidada se considera clínicamente significativo para evaluar recaídas, progresión o respuesta al tratamiento en pacientes con CIDP / PDIC.',
};

export function validarPuntajes(puntajeSuperior, puntajeInferior) {
  const errores = [];

  for (const [nombre, valor] of [
    ['puntaje_superior', puntajeSuperior],
    ['puntaje_inferior', puntajeInferior],
  ]) {
    if (!Number.isInteger(valor) || valor < 0 || valor > 5) {
      errores.push(`${nombre} debe ser un entero entre 0 y 5.`);
    }
  }

  return errores;
}

export function calcularPuntajeTotal(puntajeSuperior, puntajeInferior) {
  const errores = validarPuntajes(puntajeSuperior, puntajeInferior);

  if (errores.length > 0) {
    throw new Error(errores.join(' '));
  }

  return puntajeSuperior + puntajeInferior;
}

export function interpretarCambio(puntajeActual, puntajeAnterior) {
  if (puntajeAnterior === null || puntajeAnterior === undefined) {
    return {
      cambio: null,
      significativo: false,
      interpretacion: 'Sin evaluación previa',
    };
  }

  const cambio = puntajeActual - puntajeAnterior;

  if (cambio >= 1) {
    return { cambio, significativo: true, interpretacion: 'Empeoramiento' };
  }

  if (cambio <= -1) {
    return { cambio, significativo: true, interpretacion: 'Mejoría' };
  }

  return { cambio: 0, significativo: false, interpretacion: 'Sin cambio' };
}