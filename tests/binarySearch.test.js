const { binarySearch } = require("../src/binarySearch");
describe("binarySearch — Casos funcionales básicos", () => {
  const sorted = [2, 5, 8, 12, 16, 23, 38, 45, 67, 99];

  test("CP-01: encuentra un elemento en el extremo izquierdo del arreglo", () => {
    expect(binarySearch(sorted, 2)).toBe(0);
  });

  test("CP-02: encuentra un elemento en el extremo derecho del arreglo", () => {
    expect(binarySearch(sorted, 99)).toBe(9);
  });

  test("CP-03: encuentra un elemento en la posición central del arreglo", () => {
    expect(binarySearch(sorted, 16)).toBe(4);
  });

  test("CP-04: encuentra un elemento en una posición arbitraria intermedia", () => {
    expect(binarySearch(sorted, 38)).toBe(6);
  });

  test("CP-05: retorna -1 cuando el elemento no existe en el arreglo", () => {
    expect(binarySearch(sorted, 100)).toBe(-1);
  });

  test("CP-06: retorna -1 cuando el elemento es menor que todos los del arreglo", () => {
    expect(binarySearch(sorted, 1)).toBe(-1);
  });

  test("CP-07: retorna -1 cuando el elemento es mayor que todos los del arreglo", () => {
    expect(binarySearch(sorted, 200)).toBe(-1);
  });
});

describe("binarySearch — Casos con arreglos especiales", () => {
  test("CP-08: retorna -1 con un arreglo vacío", () => {
    expect(binarySearch([], 5)).toBe(-1);
  });

  test("CP-09: encuentra el único elemento en un arreglo de un solo ítem", () => {
    expect(binarySearch([42], 42)).toBe(0);
  });

  test("CP-10: retorna -1 cuando el único elemento no coincide con el objetivo", () => {
    expect(binarySearch([42], 7)).toBe(-1);
  });

  test("CP-11: opera correctamente con números negativos en el arreglo", () => {
    const negatives = [-50, -30, -10, 0, 15];
    expect(binarySearch(negatives, -10)).toBe(2);
  });

  test("CP-12: opera correctamente cuando el objetivo es cero", () => {
    const withZero = [-20, -5, 0, 8, 14];
    expect(binarySearch(withZero, 0)).toBe(2);
  });
});

describe("binarySearch — Casos de manejo de errores", () => {
  test("CP-13: lanza TypeError si el primer argumento no es un arreglo", () => {
    expect(() => binarySearch("no-es-arreglo", 5)).toThrow(TypeError);
  });

  test("CP-14: lanza TypeError si se pasa null como arreglo", () => {
    expect(() => binarySearch(null, 5)).toThrow(TypeError);
  });
});