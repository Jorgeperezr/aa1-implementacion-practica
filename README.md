# Aprendizaje Autónomo 1 - Implementación Práctica

UIDE - Sistemas de la Información
Asignatura: Diseño de Pruebas, Control de Calidad y Mantenimiento
Estudiante: Jorge Pérez Rodríguez

## Descripción

Este proyecto implementa el algoritmo de búsqueda binaria en JavaScript y lo somete a un conjunto de pruebas unitarias mediante el framework Jest, generando un reporte de cobertura de código. El objetivo es demostrar la implementación y prueba de un algoritmo usando un framework de pruebas unitarias.

## Estructura del proyecto

- `src/binarySearch.js` — Implementación del algoritmo de búsqueda binaria.
- `tests/binarySearch.test.js` — Catorce casos de prueba organizados en tres suites.
- `package.json` — Configuración del proyecto y dependencias.

## Instalación

Instalar las dependencias:

```
npm install
```

## Ejecución

Ejecutar las pruebas con reporte de cobertura:

```
npm test
```

Esto ejecuta los catorce casos de prueba y genera un reporte de cobertura en la carpeta `coverage/`. Para ver el reporte HTML:

```
open coverage/lcov-report/index.html
```

## Casos de prueba

Los catorce casos se organizan en tres suites:

- Casos funcionales básicos (CP-01 a CP-07): localización en distintas posiciones y búsquedas fallidas.
- Casos con arreglos especiales (CP-08 a CP-12): arreglo vacío, de un elemento, valores negativos y cero.
- Casos de manejo de errores (CP-13 y CP-14): validación de entradas inválidas con TypeError.

## Herramientas utilizadas

- jest — framework de pruebas unitarias y cobertura de código (Istanbul).
