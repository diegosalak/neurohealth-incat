import test from 'node:test';
import assert from 'node:assert/strict';

import {
  calcularPuntajeTotal,
  interpretarCambio,
  validarPuntajes,
} from './incat.js';

test('calcula el total sumando los dos puntajes', () => {
  assert.equal(calcularPuntajeTotal(2, 3), 5);
});

test('acepta puntajes enteros entre 0 y 5', () => {
  assert.deepEqual(validarPuntajes(0, 5), []);
});

test('rechaza puntajes menores que 0 o mayores que 5', () => {
  assert.equal(validarPuntajes(-1, 2).length, 1);
  assert.equal(validarPuntajes(2, 6).length, 1);
});

test('rechaza puntajes que no sean enteros', () => {
  assert.equal(validarPuntajes(1.5, 2).length, 1);
  assert.equal(validarPuntajes('2', 2).length, 1);
});

test('identifica que no hay evaluación previa', () => {
  assert.deepEqual(interpretarCambio(4, null), {
    cambio: null,
    significativo: false,
    interpretacion: 'Sin evaluación previa',
  });
});

test('interpreta un aumento como empeoramiento significativo', () => {
  assert.deepEqual(interpretarCambio(5, 4), {
    cambio: 1,
    significativo: true,
    interpretacion: 'Empeoramiento',
  });
});

test('interpreta una disminución como mejoría significativa', () => {
  assert.deepEqual(interpretarCambio(3, 5), {
    cambio: -2,
    significativo: true,
    interpretacion: 'Mejoría',
  });
});

test('identifica que cero es sin cambio', () => {
  assert.deepEqual(interpretarCambio(4, 4), {
    cambio: 0,
    significativo: false,
    interpretacion: 'Sin cambio',
  });
});