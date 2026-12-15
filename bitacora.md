| Propiedad | Tipo de Dato | Significado |
| :--- | :--- | :--- |
| `id` | `Number` (Entero) | Identificador único y correlativo asignado a cada registro de venta.[cite: 1] |
| `fecha` | `String` (Formato `YYYY-MM-DD`) | Fecha exacta en la que se realizó la transacción comercial (durante septiembre de 2026).[cite: 1] |
| `cliente` | `String` (Código alfanumérico) | Código asignado al cliente que realizó la compra (ej. `"C01"`, `"C02"`).[cite: 1] |
| `producto` | `String` | Nombre, variedad o tipo de producto de café/accesorio adquirido (ej. `"Origen Huila 500 g"`, `"Prensa francesa"`).[cite: 1] |
| `ciudad` | `String` | Ciudad de destino o sucursal donde se registra la venta.[cite: 1] |
| `cantidad` | `Number` (Entero) | Número de unidades del producto compradas en dicha transacción.[cite: 1] |
| `precio` | `Number` (Moneda / Numérico) | Valor unitario del producto en pesos colombianos ($).[cite: 1] |

## Casos borde detectados

Revisando minuciosamente los datos proporcionados en el arreglo, se identifican los siguientes tres problemas de calidad y sus respectivas decisiones de manejo:

1. **Inconsistencia de formato en las mayúsculas (Ciudades):**
   * *Problema:* La mayoría de los registros tienen la ciudad capitalizada correctamente (ej. `"Medellín"`, `"Bogotá"`, `"Cali"`), pero en el **id: 5** aparece `"medellín"` en minúsculas. Si se agrupa o filtra por texto exacto de forma automatizada, esto creará categorías separadas por un error tipográfico.
   * *Decisión:* Estandarizar todas las cadenas de texto de la propiedad `ciudad` utilizando un método de normalización en JavaScript (como `.toLowerCase()` y capitalizando la primera letra) antes de realizar cualquier análisis o conteo.

2. **Cantidad ilógica o anómala (Cantidades):**
   * *Problema:* En el **id: 8**, la `cantidad` registrada es `0` (`cantidad: 0`) a pesar de tener un precio asociado de `42000`. Una venta con cero unidades no representa una transacción real y puede distorsionar métricas de volumen e ingresos totales.
   * *Decisión:* Filtrar y excluir este registro de los cálculos de unidades vendidas y de ingresos totales, tratándolo como un error de registro operativo o una transacción anulada.

3. **Duplicidad de identificadores o patrones de compra repetidos (Clientes / Fechas):**
   * *Problema:* El cliente `"C01"` realiza compras el mismo día con parámetros idénticos (`id: 1` e `id: 4` comparten fecha `"2026-09-01"`, cliente `"C01"`, producto `"Origen Huila 500 g"` y precio). Esto puede tratarse de un registro duplicado por error en la inserción de datos en la base de datos o transacciones separadas legítimas.
   * *Decisión:* Analizar si se trata de un doble registro accidental. Dado que los IDs son distintos (`1` y `4`) pero los datos son idénticos, se optará por conservarlos solo si el requerimiento exige contar transacciones brutas, pero se documentará como una posible duplicidad a validar con el área de operaciones.


## Pseudocódigo: Indicadores del Negocio (Ciclos Manuales)

Se implementará un recorrido manual del arreglo de ventas utilizando un ciclo `for` clásico, aplicando patrones de conteo, acumulación, máximo y manejo explícito de casos borde (excluir cantidades iguales a 0).

### 1. Venta Total en Dinero (Acumulador) ------- totalVendido(ventas)
* **Qué se recorre:** El arreglo completo `ventas` desde el índice `0` hasta `ventas.length - 1`.
* **Condición:** Si la `cantidad` es mayor a `0` (evitar sumas de transacciones nulas o erróneas en los casos borde).
* **Qué se acumula:** El producto entre la `cantidad` y el `precio` de cada venta (`cantidad * precio`).
* **Valor inicial:** `let ventaTotal = 0;`

```text
INICIO
  Definir ventaTotal = 0
  PARA i = 0 HASTA ventas.length - 1 HASTA QUE i++
    SI ventas[i].cantidad > 0 ENTONCES
      ventaTotal = ventaTotal + (ventas[i].cantidad * ventas[i].precio)
    FIN SI
  FIN PARA
  MOSTRAR ventaTotal
FIN ```

### 2. Unidades Totales Vendidas ----------- unidadesVendidas(ventas)
* **Qué se recorre:** El arreglo completo ventas.
* **Condición:** Si la `cantidad` es mayor a `0`.
* **Qué se acumula:** El valor de la propiedad cantidad de cada registro válido.
* **Valor inicial:** `let unidadesTotales = 0;`

INICIO
  Definir unidadesTotales = 0
  PARA i = 0 HASTA ventas.length - 1 HASTA QUE i++
    SI ventas[i].cantidad > 0 ENTONCES
      unidadesTotales = unidadesTotales + ventas[i].cantidad
    FIN SI
  FIN PARA
  MOSTRAR unidadesTotales
FIN

### 3. Venta Más Grande / Máximo. ------------ ventaMayor(ventas)
* **Qué se recorre:** El arreglo completo ventas.
* **Condición:** Calcular el valor monetario de la transacción actual (cantidad * precio) y compararlo con el valor máximo guardado temporalmente.
* **Qué se acumula:** El valor de la venta más alta encontrada y, opcionalmente, el objeto de la venta asociada.
* **Valor inicial:** let ventaMaxima = 0;.

INICIO
  Definir ventaMaxima = 0
  Definir registroMaximo = Nulo
  PARA i = 0 HASTA ventas.length - 1 HASTA QUE i++
    SI ventas[i].cantidad > 0 ENTONCES
      CALCULARR valorTransaccion = ventas[i].cantidad * ventas[i].precio
      SI valorTransaccion > ventaMaxima ENTONCES
        ventaMaxima = valorTransaccion
        registroMaximo = ventas[i]
      FIN SI
    FIN SI
  FIN PARA
  MOSTRAR ventaMaxima, registroMaximo
FIN

### 4. Ticket Promedio
* **Qué se recorre:** No requiere un ciclo nuevo si ya se cuenta con los acumuladores anteriores, se puede recorrer contando el número de transacciones válidas.
* **Condición:** Transacciones con cantidad > 0.
* **Qué se acumula:** Contabilizar las transacciones válidas realizadas y dividir la ventaTotal entre el número total de transacciones válidas (transaccionesValidas).
* **Valor inicial:** let transaccionesValidas = 0;

INICIO
  Definir acumuladorVentas = 0
  Definir contadorTransacciones = 0
  PARA i = 0 HASTA ventas.length - 1 HASTA QUE i++
    SI ventas[i].cantidad > 0 ENTONCES
      acumuladorVentas = acumuladorVentas + (ventas[i].cantidad * ventas[i].precio)
      contadorTransacciones = contadorTransacciones + 1
    FIN SI
  FIN PARA
  SI contadorTransacciones > 0 ENTONCES
    Definir ticketPromedio = acumuladorVentas / contadorTransacciones
  SINO
    Definir ticketPromedio = 0
  FIN SI
  MOSTRAR ticketPromedio
FIN


## Pruebas de Validación y Manejo de Arreglo Vacío (`[]`)

Se ejecutaron pruebas unitarias manuales sobre las cinco funciones principales utilizando tres conjuntos de datos: el arreglo completo (`ventas`), un arreglo con un único registro válido (`[ventas[0]]`) y un arreglo vacío (`[]`).

### Decisiones de retorno ante un arreglo vacío (`[]`)

Para evitar errores de ejecución (como `NaN` o `undefined` inesperados) y mantener la coherencia de los tipos de datos que devuelve cada función, se establecieron los siguientes retornos por defecto:

| Función | Valor de retorno con `[]` | Justificación técnica |
| :--- | :--- | :--- |
| **`totalVendido([])`** | `0` (Number) | Si no hay ventas registradas, el ingreso monetario total es cero. Mantiene el tipo numérico esperado. |
| **`unidadesVendidas([])`** | `0` (Number) | Al no existir transacciones, el volumen físico de productos desplazados es cero. |
| **`ventaMayor([])`** | `null` (Object/Null) | Como esta función está diseñada para devolver un objeto (el registro completo de la venta), devolver `null` indica explícitamente la ausencia de un registro ganador sin romper la estructura de datos. |
| **`ticketPromedio([])`** | `0` (Number) | Se incluyó una guarda condicional (`if (transaccionesValidas === 0) return 0;`) para evitar una indeterminación matemática (`0 / 0`), la cual en JavaScript produciría `NaN`. |
| **`ventasPorCiudad([], ciudad)`** | `0` (Number) | Sin registros disponibles en el arreglo, la recaudación filtrada para cualquier ciudad consultada equivale a cero. |



## Verificación Manual: Tablas de Traza

Para comprobar la validez de los algoritmos implementados con ciclos `for...of`, se realizó una prueba de escritorio (tabla de traza) simulando la ejecución con una muestra de 4 registros del arreglo de ventas (incluyendo un caso borde con `cantidad: 0`).

### Datos de prueba simulados (Muestra):
* **Registro 1:** `id: 1`, `cantidad: 2`, `precio: 45000` (Subtotal = 90,000)
* **Registro 2:** `id: 2`, `cantidad: 1`, `precio: 38000` (Subtotal = 38,000)
* **Registro 3:** `id: 8`, `cantidad: 0`, `precio: 42000` (**Caso borde:** Cantidad 0, debe ser ignorado)
* **Registro 4:** `id: 4`, `cantidad: 3`, `precio: 15000` (Subtotal = 45,000)

---

### Traza 1: Función `totalVendido` (Patrón Acumulador)
* **Objetivo:** Sumar el valor monetario total de las transacciones válidas (`cantidad * precio`).
* **Estado inicial:** `acumulador = 0`

| Iteración (`venta`) | Condición (`venta.cantidad > 0`) | Operación / Cálculo (`valorVenta`) | Nuevo valor de `acumulador` |
| :--- | :--- | :--- | :--- |
| **Inicio** | — | — | `0` |
| **Vuelta 1** (ID 1) | `2 > 0` (Verdadero) | `0 + (2 * 45000)` = `0 + 90000` | `90000` |
| **Vuelta 2** (ID 2) | `1 > 0` (Verdadero) | `90000 + (1 * 38000)` = `90000 + 38000` | `128000` |
| **Vuelta 3** (ID 8) | `0 > 0` (Falso) | *Se omite por caso borde (cantidad 0)* | `128000` (Sin cambios) |
| **Vuelta 4** (ID 4) | `3 > 0` (Verdadero) | `128000 + (3 * 15000)` = `128000 + 45000` | `173000` |

* **Resultado final devuelto:** `173000`
* **Comprobación:** Coincide exactamente con la ejecución de la función `totalVendido()` en el entorno de Node.js.

---

### Traza 2: Función `unidadesVendidas` (Patrón Contador / Volumen)
* **Objetivo:** Sumar el total de unidades físicas desplazadas, omitiendo registros erróneos.
* **Estado inicial:** `totalUnidades = 0`

| Iteración (`venta`) | Condición (`venta.cantidad > 0`) | Operación (`totalUnidades + venta.cantidad`) | Nuevo valor de `totalUnidades` |
| :--- | :--- | :--- | :--- |
| **Inicio** | — | — | `0` |
| **Vuelta 1** (ID 1) | `2 > 0` (Verdadero) | `0 + 2` | `2` |
| **Vuelta 2** (ID 2) | `1 > 0` (Verdadero) | `2 + 1` | `3` |
| **Vuelta 3** (ID 8) | `0 > 0` (Falso) | *Se omite por caso borde (cantidad 0)* | `3` (Sin cambios) |
| **Vuelta 4** (ID 4) | `3 > 0` (Verdadero) | `3 + 3` | `6` |

* **Resultado final devuelto:** `6`
* **Comprobación:** La traza manual corrobora que el ciclo evalúa correctamente la condición de exclusión y suma de forma exacta el volumen de unidades, coincidiendo con el resultado arrojado por el programa.


### Preguntas clave por función

#### 1. `totalVendido` / `totalVendidoM`
* **¿Qué recorro?** El arreglo `ventas` completo (mediante `for...of` en la versión tradicional o encadenando métodos arreglados en la versión `M`).
* **¿Qué filtro?** Registros con `venta.cantidad > 0`.
* **¿Qué transformo?** Cada objeto `venta` válida se convierte en su valor monetario total mediante `valorVenta(venta)` (`cantidad * precio`).
* **¿Qué acumulo?** El dinero total acumulado de las ventas válidas, partiendo desde `0`.
* **¿Cómo agrupo?** No agrupa por categoría; consolida todo en un único total numérico.

#### 2. `unidadesVendidas` / `unidadesVendidasM`
* **¿Qué recorro?** El arreglo `ventas` completo.
* **¿Qué filtro?** Registros con `venta.cantidad > 0`.
* **¿Qué transformo?** Cada `venta` válida aporta su propiedad numérica `venta.cantidad`.
* **¿Qué acumulo?** La suma total de unidades físicas vendidas, iniciando en `0`.
* **¿Cómo agrupo?** No agrupa; devuelve un único número total de unidades.

#### 3. `ventaMayor`
* **¿Qué recorro?** El arreglo `ventas` completo.
* **¿Qué filtro?** Registros con `venta.cantidad > 0` (y validando que el arreglo no esté vacío).
* **¿Qué transformo?** Cada `venta` válida se evalúa según su monto calculado con `valorVenta(venta)`.
* **¿Qué acumulo?** El mayor valor monetario encontrado hasta el momento (o el objeto/registro correspondiente según la implementación, partiendo de `0` o `null`).
* **¿Cómo agrupo?** No agrupa; selecciona un único máximo global.

#### 4. `ticketPromedio`
* **¿Qué recorro?** El arreglo `ventas` completo.
* **¿Qué filtro?** Registros con `venta.cantidad > 0` (evitando división entre cero si no hay ventas válidas).
* **¿Qué transformo?** Cada venta válida aporta su valor monetario (`valorVenta(venta)`) y cuenta como una transacción válida.
* **¿Qué acumulo?** Tanto el dinero total acumulado como el conteo de ventas válidas, para luego dividir `total / cantidadVentas`.
* **¿Cómo agrupo?** No agrupa; resume en un único promedio.

#### 5. `ventasPorCiudad` / `ventasPorCiudadM`
* **¿Qué recorro?** El arreglo `ventas` completo.
* **¿Qué filtro?** Primero ventas con `venta.cantidad > 0`, y luego aquellas cuya ciudad normalizada (`venta.ciudad.trim().toLowerCase()`) coincida exactamente con la `ciudadBuscada` normalizada.
* **¿Qué transformo?** Los textos de ciudad se limpian con `.trim().toLowerCase()`, y cada venta coincidente se convierte en su valor con `valorVenta(venta)`.
* **¿Qué acumulo?** El dinero total vendido únicamente para la ciudad consultada, empezando en `0`.
* **¿Cómo agrupo?** Filtra y acumula un solo grupo (la ciudad solicitada), devolviendo un número.

#### 6. `totalPorCiudad`
* **¿Qué recorro?** El arreglo `ventas` completo.
* **¿Qué filtro?** Registros con `venta.cantidad > 0`.
* **¿Qué transformo?** El nombre de cada ciudad con `.trim().toLowerCase()` (para unificar variantes como `"Bogotá"` y `"Bogotá "`) y cada venta en `valorVenta(venta)`.
* **¿Qué acumulo?** El dinero vendido dentro de la clave correspondiente a cada ciudad normalizada dentro de un objeto diccionario (`{}`).
* **¿Cómo agrupo?** Por clave normalizada de ciudad (`acumulador[ciudadLimpia]`), inicializando en `0` si la llave aún no existe (`if (!acumulador[ciudadLimpia])`).

#### 7. `unidadesPorProducto`
* **¿Qué recorro?** El arreglo `ventas` completo.
* **¿Qué filtro?** Registros con `venta.cantidad > 0`.
* **¿Qué transformo?** El nombre del producto con `.trim().toLowerCase()` y cada registro en su número de unidades (`venta.cantidad`).
* **¿Qué acumulo?** La suma de unidades vendidas por cada producto en un objeto diccionario (`{}`), iniciando en `0` cuando aparece por primera vez.
* **¿Cómo agrupo?** Por clave normalizada de producto (`acumulador[productoLimpio]`).

#### 8. `topProductosPorValor`
* **¿Qué recorro?** Primero el arreglo `ventas` (para construir el diccionario de ingresos por producto), luego el arreglo de pares generado con `Object.entries(...)`, y finalmente el arreglo recortado de tamaño `k`.
* **¿Qué filtro?** Registros con `venta.cantidad > 0` en el paso inicial, y luego un recorte a los primeros `k` elementos con `.slice(0, k)`.
* **¿Qué transformo?** Normalizo el nombre del producto (`.trim().toLowerCase()`), convierto el diccionario en un arreglo de pares `[producto, totalDinero]` con `Object.entries()`, copio con `[...]` para no mutar el original, y ordeno descendentemente con `.sort((a, b) => b[1] - a[1])`.
* **¿Qué acumulo?** Primero acumulo el dinero total por producto en un diccionario; luego ordeno esos totales de mayor a menor.
* **¿Cómo agrupo?** Agrupa primero por producto normalizado (sumando ingresos) y luego ordena y recorta los `k` grupos con mayor facturación.

Los errores reportados por la gerente son:

1.Ciudades duplicadas en la agrupacion por ciudad (no diferencia mayusculas de minusculas o espacios).
2. NaN en el ticket promedio cuando se consulta un dia sin ventas (arreglo vacio o transacciones invalidas).

1. Ciudades duplicadas
  Sintoma: Al Agrupar las ventas por ciudad, aparece la misma ciudad repetida mas de una vez.

  Entrada que lo produce: un arreglo de ventas donde la propiedad ciudad tiene variaciones de mayusculas al inicio y/o espacios.

  Hipotesis: Debido a que venta.ciudad no esta normalizado, javascript trata las mayusculas o espacios como caracteres diferentes.

  Prueba realizada: Se evalua totalPorCiudad(ventasCiudadesDuplicadas) en analitica.js.
  
  Causa: No se normalizo el texto al construir o consultar las claves de agrupacion por ciudad.

  Correccion: Normalizar cada ciudad con venta.ciudad.trim().toLowerCase() antes de inicializar, comparar o sumar en el objeto acumulador dentro de totalPorCiudad(ventas).

  Demostracion:

  const ventasCiudadesDuplicadas = [
  { producto: "Café", cantidad: 2, precio: 15000, ciudad: "Medellín", fecha: "2026-11-10" },
  { producto: "Café", cantidad: 1, precio: 15000, ciudad: " medellín", fecha: "2026-11-10" },
  { producto: "Pan", cantidad: 3, precio: 5000, ciudad: "MEDELLÍN ", fecha: "2026-11-10" }
];

const resultadoCiudades = totalPorCiudad(ventasCiudadesDuplicadas);
console.log(resultadoCiudades);
// Salida esperada: { "medellín": 75000 }
// (2*15000 + 1*15000 + 3*5000 = 30000 + 15000 + 15000 = 60000 -> ojo: 30000 + 15000 + 15000 = 60000)


2. NaN en ticket promedio de un dia sin ventas
  Sintoma: Al calcular el ticket promedio para una fecha sin ventas, el resultado era NaN, en lugar de mostrar 'cero'.

  Entradaque lo produce: Un arreglo vacio o un arreglo donde ninguna venta.cantidad > 0.

  Hipotesis: Al dividir acumuladorDinero/ transaccionesValidas, pero transacciones validas=0, acumuladorDinero=0, en javascript dividir 0 /0 produce NaN.

  Prueba Realizada: Se llama ticketPromedio([]) y ticketPromedio(ventasDelDia(ventas, "2020-01-01")) sobre la implementación de analitica.js.

  Causa: Dividir entre cero no esta definido (tiende a infinito).

  Correccion: Verificar si transaccionesValidas === 0 antes de dividir y retornar 0 en ese caso, además de validar con Number.isFinite en el formateo.
  
  Demostracion:

  const sinVentas = [];
  const promedioSinVentas = ticketPromedio(sinVentas);

  console.log("Promedio día sin ventas:", promedioSinVentas); // 0
  console.log("Es NaN?:", Number.isNaN(promedioSinVentas));   // false
  console.log("Formato COP:", formatoCOP(promedioSinVentas)); // "$ 0" (o "$0" según entorno)


  25/11/26

  /////////////////////////DIA 2 SEMANA 1/////////////////////////////////////////////////////////

  /* 
.set(clave, valor) — Guardar o actualizar
Agrega una nueva entrada con clave y valor. Si la clave ya existía, 
sobrescribe su valor anterior; si no existía, la crea y devuelve el mismo Map 

.has(clave) — Comprobar si existe
Devuelve true si la clave está guardada en el Map, o false si no está. Es ideal 
antes de insertar si no quieres sobrescribir un registro previo.

.get(clave) — Leer el valor
Devuelve el valor asociado a clave. Si la clave no existe en el Map, devuelve 
undefined.

.delete(clave) elimina solo la entrada de esa clave. Devuelve true si existía 
y se borró, o false si no existía.

.clear() vacía por completo el Map (deja size en 0).

.size — Cantidad de elementos (propiedad)
A diferencia de los anteriores, .size no lleva paréntesis porque es una 
propiedad. Indica cuántos pares clave-valor hay guardados en ese momento.

.keys(): devuelve las claves ("origen huila 500 g", etc.).

.values(): devuelve solo los valores ({ producto: ..., precio: ... }).

.entries(): devuelve pares [clave, valor].

.forEach((valor, clave) => { ... }): recorre cada elemento (el primer 
argumento es valor y el segundo es clave).

//////////////////////////////////////////////////////////////////////////////

Como leer la condicion de negacion

¿Cómo se lee con los dos casos?
Si la clave NO está en el mapa:

mapa.has(clave) da false.

!mapa.has(clave) invierte false y da true.

Como la condición es true, sí entra al if y ejecuta mapa.set(...) para 
guardarla por primera vez.

Si la clave SÍ está en el mapa:

mapa.has(clave) da true.

!mapa.has(clave) invierte true y da false.

Como la condición es false, no entra al if y no la vuelve a guardar.

/////////////////////////////////////////////////////////////////////////////////////////

Un truco para leerlo sin enredarte

En vez de decir "si no tiene", cámbialo mentalmente a: "si aún no lo he registrado...":

if (!mapa.has(clave)) { // "Si aún no he registrado esta clave..."
  mapa.set(clave, ...);  // "...regístrala."
}

//////////////////////////////////////////////////////////////////////////////////////////

*/

{} (llaves): crea un objeto:  { visitas: 0 comparaciones: 0 }.
[] (corchetes): crea un arreglo:  [1, 2, 3].


## Antes de medir (n -> 10 * n)

Supuesto: cada función recorre `ventas` de longitud `n` en un solo ciclo (`O(n)` / crecimiento lineal proporcional a `n`). Al multiplicar `n` por `10`, espero que las métricas que dependen de `n` también se multipliquen por `10`.

1. `totalVendido`
   - `visitas`: de `n` a `10 * n` (factor x10; se visita cada elemento una vez).
   - `comparaciones`: `0` -> `0` (no realiza comparaciones condicionales en el recorrido).
   - Total de operaciones contadas (`visitas + comparaciones`): de `n` a `10 * n` (factor x10).

2. `ventaMayor`
   - `visitas`: de `n` a `10 * n` (factor x10).
   - `comparaciones`: de `n` a `10 * n` (factor x10; una comparación `montoActual > mayorMonto` por cada elemento).
   - Total de operaciones contadas (`visitas + comparaciones`): de `2 * n` a `20 * n` (factor x10).

3. `totalPorCiudad`
   - `visitas`: de `n` a `10 * n` (factor x10).
   - `comparaciones`: de `n` a `10 * n` (factor x10; una verificación `totalesPorCiudad.has(ciudad)` por cada elemento).
   - Total de operaciones contadas (`visitas + comparaciones`): de `2 * n` a `20 * n` (factor x10).


## Análisis de complejidad algorítmica — Medición (`n = 100` a `100.000`)

### 1. Comparación entre predicciones y resultados
* **Predicción inicial:** Se esperaba que `primeraVenta` mantuviera un costo prácticamente fijo sin importar el volumen de ventas, mientras que `totalVendido`, `ventaMayor` y `totalPorCiudad` aumentaran su cantidad de operaciones de forma proporcional al tamaño `n` del arreglo, sin llegar a un crecimiento cuadrático.
* **Resultado observado:** Al ejecutar `src/medir.js` para `n = 100`, `1.000`, `10.000` y `100.000` sobre los datos sintéticos de ventas de café de especialidad y accesorios (`id`, `fecha`, `cliente`, `producto`, `ciudad`, `cantidad`, `precio`), los registros confirman la predicción: cada vez que `n` se multiplica por `10`, las operaciones de las tres funciones de recorrido se multiplican por `10`, mientras que `primeraVenta` se mantiene igual.
* **Ajuste / observación:** No se presentó crecimiento cuadrático (`O(n²)`) en ninguna función porque ninguna anida recorridos completos sobre el arreglo de ventas. En `totalPorCiudad`, el procesamiento principal ocurre al recorrer las `n` ventas, y cualquier cierre posterior depende del número de ciudades distintas y no de `n`.

### 2. Clasificación y justificación

| Función | Clasificación | Comportamiento numérico (`100` → `100.000`) | Justificación con el código |
| :--- | :--- | :--- | :--- |
| `primeraVenta` | `O(1)` | Constante (`x1` al multiplicar `n` por `10`; p. ej., `2` operaciones en cada `n`: `1` comparación y `1` visita) | Verifica si el arreglo es válido y tiene elementos y retorna `ventas[0]` directamente; no contiene bucles que dependan de `n`. |
| `totalVendido` | `O(n)` | Lineal (`x10` al multiplicar `n` por `10`; p. ej., `100` → `1.000` → `10.000` → `100.000`) | Recorre el arreglo de `n` ventas una sola vez ejecutando un número constante de pasos por cada registro (`cantidad` y `precio`). |
| `ventaMayor` | `O(n)` | Lineal (`x10` al multiplicar `n` por `10`; p. ej., `200` → `2.000` → `20.000` → `200.000` sumando visitas y comparaciones) | Itera una vez por las `n` ventas comparando el monto de cada venta contra el mayor acumulado hasta el momento. |
| `totalPorCiudad` | `O(n)` | Lineal (`x10` al multiplicar `n` por `10`; escala proporcionalmente con `n`) | Recorre las `n` ventas acumulando totales por `ciudad` en tiempo promedio constante por elemento en un solo pase principal. |


*****Para el minireto 6 se realizaron las purebas en explorar.js********


### Traza de un arreglo de 5 ventas (`n = 5`)

Dado un arreglo `ventas = [v0, v1, v2, v3, v4]` (índices del `0` al `4`), la función recorre los pares `(i, j)` con `j = i + 1` y compara `ventas[i].cliente === ventas[j].cliente`:

- **`i = 0`** (`j` de `1` a `4` → **4 comparaciones**):
  1. `(0, 1)` → `ventas[0].cliente === ventas[1].cliente`
  2. `(0, 2)` → `ventas[0].cliente === ventas[2].cliente`
  3. `(0, 3)` → `ventas[0].cliente === ventas[3].cliente`
  4. `(0, 4)` → `ventas[0].cliente === ventas[4].cliente`
- **`i = 1`** (`j` de `2` a `4` → **3 comparaciones**):
  5. `(1, 2)` → `ventas[1].cliente === ventas[2].cliente`
  6. `(1, 3)` → `ventas[1].cliente === ventas[3].cliente`
  7. `(1, 4)` → `ventas[1].cliente === ventas[4].cliente`
- **`i = 2`** (`j` de `3` a `4` → **2 comparaciones**):
  8. `(2, 3)` → `ventas[2].cliente === ventas[3].cliente`
  9. `(2, 4)` → `ventas[2].cliente === ventas[4].cliente`
- **`i = 3`** (`j` de `4` a `4` → **1 comparación**):
  10. `(3, 4)` → `ventas[3].cliente === ventas[4].cliente`
- **`i = 4`** (`j` inicia en `5`, no entra al ciclo interno → **0 comparaciones**).

**Total para `n = 5`:** `4 + 3 + 2 + 1 + 0 = 10` comparaciones.

---

### Generalización

Para un arreglo de tamaño `n`, el ciclo interno ejecuta `(n - 1)` comparaciones cuando `i = 0`, `(n - 2)` cuando `i = 1`, y así sucesivamente hasta `1` comparación cuando `i = n - 2`.

La cantidad total de comparaciones entre pares `(i, j)` es:

\text{Comparaciones}(n) = (n - 1) + (n - 2) + \dots + 2 + 1 = \frac{n(n - 1)}{2}

Al desarrollar la expresión:

$\frac{n^2 - n}{2}$

El término dominante es n^2, por lo que la función tiene una complejidad temporal cuadrática **$O(n^2)$** (sin contar las búsquedas adicionales que realiza `!recurrentes.includes(...)` cada vez que encuentra una coincidencia)[cite: 1].


| Tamaño (`n`) | Comparaciones pares `(i, j)` (`n*(n-1)/2`) | Tiempo medido (`console.timeEnd`) | Relación real respecto al `n` anterior |
| --- | --- | --- | --- |
| 1.000 | 499.500 | 24.902 ms | — |
| 2.000 | 1.999.000 | 36.405 ms | ~1.46x |
| 4.000 | 7.998.000 | 94.108 ms | ~2.59x |
| 8.000 | 31.996.000 | 388.536 ms | ~4.13x |
| 16.000 | 127.992.000 | 1.393 s (1.393 ms) | ~3.59x |

### Análisis al duplicar `n` y relación con $O(n^2)$

En una complejidad cuadrática $O(n^2)$, duplicar el tamaño de entrada `n` multiplica aproximadamente por **4** el trabajo principal (el número de pares `(i, j)` crece de forma cuadrática).

- **Tramos pequeños (`1.000` → `2.000`: `~1.46x` y `2.000` → `4.000`: `~2.59x`):** el factor es inferior a `4x` porque influyen costos fijos iniciales de ejecución/JIT del motor JavaScript frente a cantidades relativamente bajas de iteraciones.
- **Tramos mayores (`4.000` → `8.000`: `~4.13x` y `8.000` → `16.000`: `~3.59x`):** el crecimiento se aproxima al comportamiento cuadrático teórico (~4x al duplicar `n`), haciendo que el tiempo suba de decenas de milisegundos a más de `1.3 s` en `16.000` registros.

Esto evidencia que el cuello de botella es estructural ($O(n^2)$ por los ciclos anidados y búsquedas repetidas) y no solo un detalle menor de sintaxis.



### Estimación de tiempos para `100.000` y `1.000.000` de ventas

Dado que la función tiene complejidad cuadrática $O(n^2)$, el tiempo escala aproximadamente con el cuadrado del tamaño de entrada ($T(n) \propto n^2$). Usando como base la medición de `n = 16.000` (`1.393 s`):

1. **Para `n = 100.000`:**
   - Factor de escala respecto a `16.000`: $(100.000 / 16.000)^2 = (6.25)^2 = 39.0625\times$
   - **Tiempo estimado:** $1.393\text{ s} \times 39.0625 \approx \mathbf{54.4\text{ segundos}}$ *(menor a 2 minutos, por lo tanto es viable ejecutarlo).*
   - **Tiempo real medido (`n = 100.000`):** _[pegar aquí el resultado de `console.timeEnd`]_

2. **Para `n = 1.000.000`:**
   - Factor de escala respecto a `16.000`: $(1.000.000 / 16.000)^2 = (62.5)^2 = 3.906.25\times$
   - **Tiempo estimado:** $1.393\text{ s} \times 3.906.25 \approx 5.441\text{ segundos} \approx \mathbf{90.7\text{ minutos}}\ (\approx 1\text{ hora y } 31\text{ minutos})$.

**Conclusión:** Con volúmenes anuales grandes, la implementación $O(n^2)$ deja de ser viable en producción, pasando de milisegundos en pruebas pequeñas a casi un minuto con `100.000` registros y más de una hora y media con `1.000.000`.



### Costo oculto: `recurrentes.includes()` en el peor caso

Dentro del ciclo interno, cuando `ventas[i].cliente === ventas[j].cliente`, la expresión `!recurrentes.includes(ventas[i].cliente)` ejecuta una búsqueda lineal sobre el arreglo `recurrentes` para evitar duplicados[cite: 1].

- **Qué ocurre por dentro:** `.includes()` recorre `recurrentes` elemento por elemento hasta encontrar el valor o llegar al final, añadiendo un costo de hasta $O(k)$ por cada coincidencia (siendo `k` la longitud actual de `recurrentes`, acotada en el peor caso por `n`).
- **Impacto en el peor caso:** además del costo cuadrático $O(n^2)$ de los ciclos anidados `i` y `j`, cada coincidencia adicional implica escanear `recurrentes`[cite: 1]. En un escenario extremo donde se produzcan coincidencias de forma repetida mientras `recurrentes` alcanza un tamaño proporcional a `n`, el número total de operaciones elementales escala hasta **$O(n^3)$** en el peor caso teórico (y en general aumenta conforme crece la cantidad de clientes recurrentes).
- **Por qué es clave para optimizar:** eliminar el doble ciclo y reemplazar la verificación lineal por una estructura de acceso promedio $O(1)$ (como un `Map` o `Set`) elimina tanto el $O(n^2)$ de pares como el escaneo repetido de `recurrentes`.

### Conclusión para la gerencia

El reporte de clientes recurrentes funciona sin problema con pocos datos, pero se vuelve lento con el historial anual porque la forma actual de calcularlo compara cada venta con todas las ventas posteriores y, cada vez que encuentra un cliente repetido, revisa toda la lista de clientes ya guardados para asegurarse de no anotarlo dos veces[cite: 1].

Con pocas ventas ese trabajo adicional casi no se nota, pero al acumular registros de todo el año la cantidad de revisiones crece de forma desproporcionada: algo que toma milisegundos o un par de segundos en pruebas pequeñas puede tardar cerca de un minuto con 100.000 ventas y más de una hora con 1.000.000[cite: 3].

En conclusión, el problema no está en la información ni en el equipo, sino en que el cálculo actual repite demasiadas comprobaciones a medida que aumenta el tamaño del historial[cite: 1]. Cambiando el enfoque para contabilizar las compras de cada cliente en un solo recorrido, el reporte podrá calcularse de forma rápida y estable incluso con volúmenes grandes.


02-12-2026

## MiniReto 9 — Optimización de clientes recurrentes

### 1. Entender el problema
- **Objetivo:** Obtener el listado de clientes que han realizado más de una compra (2 o más transacciones) dentro del historial de ventas de Café Origen.
- **Entradas:** Un arreglo de objetos `ventas` de tamaño "n"(con capacidad de escalar hasta 100.000 registros), donde cada registro contiene el identificador del cliente ( ejemplo, `clienteId` o `cliente`).
- **Salidas:** Un arreglo con los identificadores únicos de los clientes recurrentes (sin valores repetidos).
- **Restricciones:**
  - Debe ejecutarse en tiempo lineal O(n) o mejor para procesar $100.000$ ventas en segundos y cumplir los tiempos exigidos por el marketplace.
  - No se debe mutar el arreglo original de `ventas`.
  - Cada cliente recurrente debe aparecer una única vez en la salida, sin importar cuántas compras adicionales haya realizado.

### 2. Ejemplos y casos borde
- **Caso normal:**
  - **Entrada:** `[{ clienteId: "C1" }, { clienteId: "C2" }, { clienteId: "C1" }, { clienteId: "C3" }, { clienteId: "C1" }]`
  - **Salida:** `["C1"]` (`C1` aparece 3 veces; `C2` y `C3` solo 1 vez).
- **Caso borde 1 — Arreglo vacío:**
  - **Entrada:** `[]`
  - **Salida:** `[]`
- **Caso borde 2 — Un solo registro:**
  - **Entrada:** `[{ clienteId: "C1" }]`
  - **Salida:** `[]` (con una sola compra ningún cliente puede ser recurrente).
- **Caso borde 3 — Todos los clientes son únicos:**
  - **Entrada:** `[{ clienteId: "C1" }, { clienteId: "C2" }, { clienteId: "C3" }]`
  - **Salida:** `[]`
- **Caso borde 4 — Todos los registros pertenecen al mismo cliente:**
  - **Entrada:** `[{ clienteId: "C1" }, { clienteId: "C1" }, { clienteId: "C1" }]`
  - **Salida:** `["C1"]` (evita duplicados en el resultado final).

### 3. Fuerza bruta y su complejidad
- **Enfoque actual (v0.1 / v0.2):** Para cada venta $i$, recorrer nuevamente el arreglo mediante ciclos anidados (o métodos de búsqueda lineal como `.filter()`, `.includes()` o `.indexOf()` dentro de un bucle) para comprobar si el mismo cliente se repite y verificar si ya fue incluido en el arreglo de salida.
- **Complejidad temporal:** $O(n^2)$. Para $n = 100.000$ ventas se llegan a ejecutar hasta $\approx 10^{10}$ operaciones en el peor caso, lo que degrada severamente el tiempo de respuesta.
- **Complejidad espacial:** $O(k)$, donde $k$ representa la cantidad de clientes recurrentes almacenados en la salida ($k \le n/2$).

### 4. Idea de optimización
- **Método aplicado:** Uso de conjuntos (`Set`) para búsquedas e inserciones en tiempo constante promedio $O(1)$, reduciendo el recorrido a una sola pasada lineal.
- **Estrategia:**
  1. Instanciar dos conjuntos: `vistos` (para registrar cada cliente en su primera aparición) y `recurrentes` (para almacenar únicamente los clientes que ya existían en `vistos`).
  2. Recorrer el arreglo `ventas` una sola vez: si `vistos.has(clienteId)` es verdadero, agregar el ID a `recurrentes`; de lo contrario, agregarlo a `vistos`.
  3. Convertir `recurrentes` a arreglo (`[...recurrentes]`) y retornarlo.
- **Nueva complejidad:**
  - **Temporal:** $O(n)$ (un único recorrido sobre los $n$ elementos con operaciones de acceso $O(1)$ promedio).
  - **Espacial:** $O(u)$, donde $u$ es el número de clientes únicos ($u \le n$).


  ### 5. Intercambio entre tiempo y memoria (Time-Space Tradeoff)

- **Qué se gana en tiempo:** Al usar `Set` o `Map`, las consultas e inserciones por cliente pasan de recorrer arreglos de forma repetida a operar en tiempo constante promedio $O(1)$. Con una sola pasada sobre los datos, el tiempo total de ejecución se vuelve lineal $O(n)$, permitiendo procesar grandes volúmenes (como $100.000$ ventas) en un tiempo mucho menor que la versión cuadrática original $O(n^2)$[cite: 1, 2].
- **Qué se consume en memoria:** A diferencia del enfoque original (que solo almacenaba el arreglo de clientes recurrentes con costo espacial $O(k)$, donde $k \le n/2$), la nueva solución mantiene estructuras auxiliares en memoria (`vistos` y `recurrentes` en `Set`, o un `Map` de frecuencias por cliente). Su costo espacial es $O(u)$, donde $u$ es la cantidad de clientes únicos ($u \le n$).
- **Decisión de ingeniería:** En el peor caso, si todas las $n$ ventas pertenecen a clientes distintos, las estructuras auxiliares crecen proporcionalmente a $n$. Sin embargo, para el objetivo de Café Origen —cumplir los tiempos del marketplace y responder en tiempo lineal o mejor con $100.000$ ventas—, invertir algo de memoria adicional para eliminar los recorridos cuadráticos es un intercambio altamente favorable y necesario[cite: 1, 2].


### 6. Clasificación de complejidad — MiniReto 10 (Combos y frecuencias)

| Función | Complejidad temporal | Complejidad espacial adicional | Enfoque y estructura |
| :--- | :---: | :---: | :--- |
| `comboRegaloOptimizado(catalogo, valor)` | $O(n)$ | $O(u)$ | Una pasada verificando `valor - precio` en un `Map` ($O(1)$ promedio) |
| `productoEstrellaPorCiudad(ventas)` | $O(n + c \cdot p)$ $\approx O(n)$ | $O(c \cdot p)$ | `Map` por ciudad con `Map` interno de frecuencias por producto y búsqueda de máximo |
| `primerClienteUnico(ventas)` | $O(n)$ | $O(u)$ | Dos pasadas lineales: conteo en `Map` y selección del primero con frecuencia `1` |

- **`comboRegaloOptimizado(catalogo, valor)`:** Recorre una vez los $n$ productos del catálogo y realiza consultas/inserciones en tiempo constante promedio $O(1)$ sobre un `Map` de precios ya vistos ($u \le n$ precios únicos).
- **`productoEstrellaPorCiudad(ventas)`:** Contabiliza las ventas en una pasada sobre las $n$ transacciones y luego evalúa los productos por ciudad ($c$ ciudades, $p$ productos promedio por ciudad), manteniendo un orden lineal respecto al volumen de registros en los casos habituales.
- **`primerClienteUnico(ventas)`:** Ejecuta dos recorridos secuenciales de tamaño $n$: el primero acumula frecuencias por cliente en un `Map` ($u \le n$ clientes únicos) y el segundo respeta el orden del historial para retornar el primero con exactamente una compra.


### 7. Traza visual: tres primeras posiciones de la ventana (k = 7)

Valores en miles de pesos sobre `ventasDiarias`:
`[320, 410, 280, 390, 510, 620, 700, 300, 290, 450, ...]`

```text
Posición 0 (inicio = 0 | índices 0..6)  -> Total: 3.230
[ 320 | 410 | 280 | 390 | 510 | 620 | 700 ]  300   290   450 ...
  ▲                                      ▲
 sale                                 entra (ventana inicial)

Posición 1 (inicio = 1 | índices 1..7)  -> Total: 3.210  (3.230 - 320 + 300)
  320  [ 410 | 280 | 390 | 510 | 620 | 700 | 300 ]  290   450 ...
         ▲                                      ▲
        sale                                  entra

Posición 2 (inicio = 2 | índices 2..8)  -> Total: 3.090  (3.210 - 410 + 290)
  320    410  [ 280 | 390 | 510 | 620 | 700 | 300 | 290 ]  450 ...
                ▲                                      ▲
               sale                                  entra


### 8. Traza de dos punteros — `parMasCercano(precios, 100000)`

Arreglo ordenado (`n = 8`):
`índice:   0      1      2      3      4      5      6       7`
`precio: [18000, 26000, 35000, 42000, 45000, 79000, 95000, 120000]`

Estado inicial: `izq = 0` (`18000`), `der = 7` (`120000`), `mejorSuma = -Infinity`, `mejorPar = null`.

| Paso | `izq` (`precio[izq]`) | `der` (`precio[der]`) | `suma` | ¿`suma <= 100000`? | Acción y actualización |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | `0` (`18000`) | `7` (`120000`) | `138000` | No (`> 100000`) | Excede presupuesto → `der--` (`der = 6`) |
| 2 | `0` (`18000`) | `6` (`95000`) | `113000` | No (`> 100000`) | Excede presupuesto → `der--` (`der = 5`) |
| 3 | `0` (`18000`) | `5` (`79000`) | `97000` | **Sí** | `97000 > -Infinity` → `mejorSuma = 97000`, `mejorPar = [18000, 79000]`; `izq++` (`izq = 1`) |
| 4 | `1` (`26000`) | `5` (`79000`) | `105000` | No (`> 100000`) | Excede presupuesto → `der--` (`der = 4`) |
| 5 | `1` (`26000`) | `4` (`45000`) | `71000` | **Sí** | `71000 <= 97000` (no mejora `mejorSuma`); `izq++` (`izq = 2`) |
| 6 | `2` (`35000`) | `4` (`45000`) | `80000` | **Sí** | `80000 <= 97000` (no mejora `mejorSuma`); `izq++` (`izq = 3`) |
| 7 | `3` (`42000`) | `4` (`45000`) | `87000` | **Sí** | `87000 <= 97000` (no mejora `mejorSuma`); `izq++` (`izq = 4`) |
| Fin | `4` | `4` | — | Condición `izq < der` falsa | Termina el ciclo en 7 pasos y retorna `[18000, 79000]` |

- **Resultado final:** `[18000, 79000]` → **Filtros de papel x100** (`$18.000`) + **Origen Huila 1 kg** (`$79.000`) = **`$97.000`**.               



### 9. Clasificación de complejidad — MiniReto 11 (Racha de ventas y presupuesto)

| Función | Complejidad temporal | Complejidad espacial adicional | Enfoque y detalle del costo |
| :--- | :---: | :---: | :--- |
| `mejorSemanaBruta(dias, k)` | $O(n \cdot k)$ | $O(1)$ | Suma $(n - k + 1)$ bloques de tamaño $k$ desde cero (si $k \propto n$, llega a $O(n^2)$) |
| `mejorSemana(dias, k)` | $O(n)$ | $O(1)$ | Calcula la primera ventana de $k$ días y luego desliza en $O(1)$ por paso (`+entra -sale`) |
| `parMasCercano(precios, presupuesto)` | $O(n \log n)$ *(o $O(n)$ ya ordenado)* | $O(n)$ *(o $O(1)$ in-place ya ordenado)* | Ordenar precios toma $O(n \log n)$ (y copia en $O(n)$); los dos punteros recorren en $O(n)$ |

- **Costo de ordenar en `parMasCercano`:** Aunque el recorrido con dos punteros realiza como máximo $n - 1$ movimientos ($O(n)$), ordenar el arreglo de precios de menor a mayor toma $O(n \log n)$ y domina el tiempo total cuando la entrada no viene preordenada. Si el arreglo ya está ordenado y no se duplica, el costo baja a $O(n)$ en tiempo y $O(1)$ en espacio adicional.
- **Ventana deslizante vs. fuerza bruta:** `mejorSemana` mantiene un tiempo estrictamente lineal en $n$ independientemente de $k$, evitando repetir $k$ sumas en cada día como hace `mejorSemanaBruta`.

## Cierre de la semana — Resumen de construcción y estrategias de optimización (Café Origen v1.0)

### 1. Lo que se construyó en cada MiniReto

| MiniReto                                                        | Entregable / Funcionalidad construida                                                                                                                                                                                                               | Archivo(s) principal(es) |
| :---                                                            | :---                                                                                                                                                                                                                                                | :--- |
| **MiniReto 09** *(Fidelización y combos exactos)*               | Detección de clientes recurrentes (`clientesRecurrentesSet`) y búsqueda de pareja exacta de productos para tarjetas regalo (`comboRegaloFuerzaBruta` vs. `comboRegaloOptimizado`).                                                                  | `src/analitica.js`, `src/catalogo.js`, `src/verificar.js` |
| **MiniReto 10** *(Analítica geográfica y cupones)*              | Identificación del producto más vendido por ciudad (`productoEstrellaPorCiudad`) y búsqueda del primer cliente cronológico con compra única para cupón (`primerClienteUnico`).                                                                      | `src/analitica.js`, `src/datos.js`, `src/verificar.js` |
| **MiniReto 11** *(Rachas de ventas y presupuesto corporativo)*  | Cálculo de la mejor semana consecutiva de ventas (`mejorSemanaBruta` vs. `mejorSemana` con ventana deslizante) y selección de dos productos que maximicen el uso de un presupuesto sin excederlo (`parMasCercano`).                                 | `src/analitica.js`, `src/datos.js`, `src/verificar.js` |
| **MiniReto 12** *(Lanzamiento Café Origen v1.0)*                | Integración de todas las métricas en el reporte ejecutivo con soporte CLI para datos reales o `n` ventas sintéticas (`src/reporte.js`), benchmark `v0.1` vs. `v1.0` (`src/medir.js`, `RENDIMIENTO.md`) y documentación del producto (`README.md`).  | `src/reporte.js`, `src/medir.js`, `RENDIMIENTO.md`, `README.md` |

---

### 2. Estrategia de resolución aplicada en cada optimización

1. **Clientes recurrentes (`clientesRecurrentesSet`) — De $O(n^2)$ a $O(n)$ con `Set`:**
   - **Problema inicial:** Comparar cada venta contra el resto del historial o usar `.includes()` dentro de un ciclo repetía búsquedas lineales en cada iteración.
   - **Estrategia aplicada:** Uso de dos conjuntos (`vistos` y `recurrentes`) basados en tablas hash (`Set`). En un único recorrido, consultar si un cliente ya fue visto toma $O(1)$ promedio; si ya estaba en `vistos`, se registra en `recurrentes` sin duplicados.

2. **Combo de regalo exacto (`comboRegaloOptimizado`) — De $O(n^2)$ a $O(n)$ con `Map` de complementos:**
   - **Problema inicial:** La versión de fuerza bruta probaba todos los pares posibles $(i, j)$ con dos ciclos anidados.
   - **Estrategia aplicada:** En una sola pasada sobre el catálogo, para cada producto con precio $p$ se calcula su complemento necesario (`valorObjetivo - p`) y se consulta en un `Map` si ese precio ya apareció antes ($O(1)$ promedio). Si existe, se devuelve el par de inmediato; si no, se guarda el producto actual en el `Map`.

3. **Producto estrella por ciudad (`productoEstrellaPorCiudad`) — De $O(n \cdot c \cdot p)$ a $O(n)$ con `Map` anidados:**
   - **Problema inicial:** Filtrar ventas repetidamente por cada ciudad y por cada producto multiplicaba los recorridos sobre el arreglo.
   - **Estrategia aplicada:** Agrupación en un solo recorrido mediante un `Map` externo indexado por ciudad normalizada, donde cada valor es un `Map` interno que acumula las apariciones o unidades por producto. Al finalizar el conteo, se recorre cada sub-mapa para extraer el máximo local.

4. **Primer cliente único para cupón (`primerClienteUnico`) — De $O(n^2)$ a $O(n)$ en dos pasadas lineales:**
   - **Problema inicial:** Contar cuántas veces aparece cada cliente mediante un ciclo interno por cada registro generaba tiempo cuadrático.
   - **Estrategia aplicada:** Separar el conteo del orden de aparición en dos recorridos secuenciales: primero se construye un `Map` de frecuencias (`cliente -> totalCompras`) en $O(n)$, y luego se recorre nuevamente `ventas` de izquierda a derecha devolviendo el primer cliente cuya frecuencia en el `Map` sea exactamente `1`.

5. **Mejor racha semanal (`mejorSemana`) — De $O(n \cdot k)$ a $O(n)$ con Ventana Deslizante (*Sliding Window*):**
   - **Problema inicial:** `mejorSemanaBruta` recalculaba desde cero la suma de $k = 7$ días para cada posición inicial, repitiendo $k - 1$ sumas ya hechas en el paso anterior.
   - **Estrategia aplicada:** Calcular la suma inicial de los primeros $k$ días y desplazar la ventana un día a la vez en tiempo constante $O(1)$: `sumaActual += dias[i] - dias[i - k]`, conservando la suma máxima y su índice de inicio.

6. **Combo corporativo por presupuesto (`parMasCercano`) — De $O(n^2)$ a $O(n \log n)$ con Dos Punteros (*Two Pointers*):**
   - **Problema inicial:** Evaluar todas las combinaciones de dos productos del catálogo para encontrar la suma más cercana sin pasarse requería comparar todos los pares.
   - **Estrategia aplicada:** Ordenar los precios de menor a mayor ($O(n \log n)$) y ubicar dos punteros en los extremos (`izq = 0` y `der = n - 1`). En cada paso ($O(n)$ total), si `precio[izq] + precio[der] <= presupuesto` se guarda como mejor candidato y se avanza `izq++` para buscar una suma mayor; si excede el presupuesto, se retrocede `der--` para reducirla.

---

### 3. Conclusión técnica del cierre v1.0

Al sustituir búsquedas lineales repetidas y ciclos anidados por acceso indexado en `Set`/`Map` y recorridos con ventana deslizante y dos punteros, el motor de **Café Origen v1.0** pasó de degradarse cuadráticamente con el crecimiento de los datos a escalar de forma lineal, ejecutando el análisis completo sobre **100.000 ventas** en milisegundos desde un único comando (`node src/reporte.js 100000`).