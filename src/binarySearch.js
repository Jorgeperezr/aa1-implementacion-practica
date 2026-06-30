/**
 * UIDE - Diseño de Pruebas, Control de Calidad y Mantenimiento
 * Aprendizaje Autónomo 1 - Implementación práctica
 * Estudiante: Jorge Pérez Rodríguez
 *
 * Búsqueda binaria iterativa sobre un arreglo ordenado de forma ascendente.
 *
 * @param {number[]} arr - Arreglo de números ordenado ascendentemente.
 * @param {number} target - Valor a buscar.
 * @returns {number} Índice del elemento encontrado, o -1 si no existe.
 * @throws {TypeError} Si el primer argumento no es un arreglo.
 */
function binarySearch(arr, target) {
  if (!Array.isArray(arr)) {
    throw new TypeError("El primer argumento debe ser un arreglo.");
  }

  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

module.exports = { binarySearch };
