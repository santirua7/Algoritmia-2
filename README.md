# Café Origen — Analítica v0.1

Sistema de análisis de ventas en Node.js diseñado para procesar registros comerciales de **Café Origen** y generar un reporte financiero y operativo consolidado en consola.

## ¿Qué es el proyecto?

El proyecto separa la lógica de negocio del formato de presentación para facilitar su mantenimiento y prueba:

* `datos.js`: contiene el conjunto de registros de ventas (`producto`, `cantidad`, `precio`, `ciudad`, `fecha`).
* `analitica.js`: reúne las funciones puras de cálculo, filtrado, normalización de texto y agrupación de métricas.
* `reporte.js`: consume las funciones de analítica y presenta los resultados formateados en pesos colombianos (`COP`) mediante tablas alineadas en consola.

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