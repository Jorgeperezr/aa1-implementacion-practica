/**
 * Se incorpora property-based testing sobre la busqueda binaria,
 * tecnica avanzada estudiada posteriormente. Verifica propiedades
 * universales sobre multiples entradas generadas automaticamente.
 *
 * Requiere: npm install --save-dev fast-check
 */
const fc = require("fast-check");
const { binarySearch } = require("../src/binarySearch");

describe("binarySearch - Property-based testing (adecuacion del proyecto final)", () => {
  test("PROP-01: todo elemento existente es localizado en el arreglo ordenado", () => {
    fc.assert(
      fc.property(fc.array(fc.integer(), { minLength: 1 }), (arr) => {
        const ordenado = [...new Set(arr)].sort((a, b) => a - b);
        const target = ordenado[Math.floor(Math.random() * ordenado.length)];
        const resultado = binarySearch(ordenado, target);
        return ordenado[resultado] === target;
      })
    );
  });

  test("PROP-02: el resultado siempre es -1 o un indice cuyo valor coincide", () => {
    fc.assert(
      fc.property(fc.array(fc.integer()), fc.integer(), (arr, target) => {
        const ordenado = [...new Set(arr)].sort((a, b) => a - b);
        const resultado = binarySearch(ordenado, target);
        if (resultado === -1) {
          return !ordenado.includes(target);
        }
        return ordenado[resultado] === target;
      })
    );
  });
});