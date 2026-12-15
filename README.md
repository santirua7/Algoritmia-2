# Café Origen — Analítica v0.1

Sistema de análisis de ventas en Node.js diseñado para procesar registros comerciales de **Café Origen** y generar un reporte financiero y operativo consolidado en consola.

## ¿Qué es el proyecto?

El proyecto separa la lógica de negocio del formato de presentación para facilitar su mantenimiento y prueba:

* `src/catalogo.js`: define el catálogo oficial de productos de Café Origen con sus precios de venta (`producto`, `precio`).
* `src/datos.js`: contiene el conjunto de registros de ventas (`producto`, `cantidad`, `precio`, `ciudad`, `fecha`, `cliente`) y la serie histórica de ventas diarias (`ventasDiarias`).
* `src/analitica.js`: reúne las funciones puras de cálculo, filtrado, normalización de texto y algoritmos optimizados (`Set`, `Map`, ventana deslizante y dos punteros) para responder consultas de negocio en tiempo lineal.
* `src/reporte.js`: consume las funciones de analítica y presenta los resultados formateados en pesos colombianos (`COP`) mediante tablas alineadas en consola, soportando tanto datos reales como simulaciones de carga[cite: 2, 3, 4].

## Requisitos y cómo ejecutarlo

### Requisitos
* Tener instalado **Node.js** (versión 16 o superior).

### Ejecución
1. Abre una terminal en la carpeta raíz del proyecto (o dentro de `src`, según donde estén ubicados los archivos).
2. Ejecuta el reporte principal con el comando:

```bash
node src/reporte.js
```
*(Si ya estás dentro de la carpeta `src`, ejecuta `node reporte.js`).*

## ¿Qué preguntas responde este reporte?

Al ejecutar `reporte.js`, el sistema responde de forma automática a las siguientes preguntas de negocio:

1. **Resumen general de operación:**
   * ¿Cuánto dinero total se ha vendido (`totalVendidoM`)?
   * ¿Cuántas unidades físicas se han despachado (`unidadesVendidasM`)?
   * ¿Cuál es el valor del ticket promedio por transacción válida (`ticketPromedio`)?
   * ¿Cuál fue la venta individual de mayor valor (`ventaMayor`)?
2. **Desempeño geográfico:**
   * ¿Cuánto dinero genera cada ciudad (`totalPorCiudad`), consolidando registros sin duplicados por espacios o mayúsculas/minúsculas?
3. **Demanda por referencia:**
   * ¿Cuántas unidades físicas se han vendido de cada producto (`unidadesPorProducto`)?
4. **Productos estrella:**
   * ¿Cuáles son los **3 productos que más ingresos generan** ordenados de mayor a menor (`topProductosPorValor`)?
5. **Análisis diario y casos borde:**
   * ¿Cuál es el comportamiento de ventas en una fecha específica (`ventasDelDia`), tanto en un día con actividad comercial como en un día sin ventas (evitando errores como `NaN`)?

   ## Estructura del proyecto

```text
cafe-origen/
├── src/
│   ├── catalogo.js      # Catálogo oficial de productos y precios
│   ├── datos.js         # Registros históricos de ventas y totales diarios
│   ├── analitica.js     # Motor de análisis y algoritmos optimizados (v1.0)
│   ├── reporte.js       # Punto de entrada CLI y formateo del reporte ejecutivo
    ├── explorar.js      # Exploración inicial y pruebas de estructuras de datos
    ├── generador.js     # Generador de datos sintéticos para pruebas de escala  
    ├── verificar.js     # Validación de equivalencia entre fuerza bruta y versiones optimizadas
    └── medir.js         # Benchmarks y comparación de tiempos (v0.1 vs. v1.0)
├── README.md            # Documentación del producto
├── RENDIMIENTO.md       # Análisis de complejidad y comparativa v0.1 vs. v1.0
├── BITACORA.md          # Registro técnico de desarrollo, trazas y decisiones
└── pruebas.js           # Pruebas unitarias y casos borde