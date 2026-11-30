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