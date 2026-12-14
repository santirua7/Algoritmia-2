const { ventas } = require('./datos');
const { catalogo } = require('./catalogo');

const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    clientesRecurrentes,
    clientesRecurrentesMap,
    clientesRecurrentesSet,
    generarVentas,
    comboRegaloOptimizado,
    mejorSemana,
    mejorSemanaBruta,
    parMasCercano,
    comboMasCercanoAlPresupuesto
} = require('./analitica');

console.log("=== INICIO DE VERIFICACIÓN DE INDICADORES (CICLO vs. MÉTODOS) ===\n");

// 1. Verificación para Total Vendido
const resultadoCicloTotal = totalVendido(ventas);
const resultadoMetodoTotal = totalVendidoM(ventas);
const estadoTotal = (resultadoCicloTotal === resultadoMetodoTotal) ? "OK" : "DIFERENTE";

console.log(`1. Total Vendido:`);
console.log(`   - Ciclo:   ${resultadoCicloTotal}`);
console.log(`   - Métodos: ${resultadoMetodoTotal}`);
console.log(`   Resultado: [ ${estadoTotal} ]\n`);

// 2. Verificación para Unidades Vendidas
const resultadoCicloUnidades = unidadesVendidas(ventas);
const resultadoMetodoUnidades = unidadesVendidasM(ventas);
const estadoUnidades = (resultadoCicloUnidades === resultadoMetodoUnidades) ? "OK" : "DIFERENTE";

console.log(`2. Unidades Vendidas:`);
console.log(`   - Ciclo:   ${resultadoCicloUnidades}`);
console.log(`   - Métodos: ${resultadoMetodoUnidades}`);
console.log(`   Resultado: [ ${estadoUnidades} ]\n`);

// 3. Verificación para Ventas por Ciudad (Ejemplo probando con "Medellín")
const ciudadPrueba = "Medellín";
const resultadoCicloCiudad = ventasPorCiudad(ventas, ciudadPrueba);
const resultadoMetodoCiudad = ventasPorCiudadM(ventas, ciudadPrueba);
const estadoCiudad = (resultadoCicloCiudad === resultadoMetodoCiudad) ? "OK" : "DIFERENTE";

console.log(`3. Ventas por Ciudad (${ciudadPrueba}):`);
console.log(`   - Ciclo:   ${resultadoCicloCiudad}`);
console.log(`   - Métodos: ${resultadoMetodoCiudad}`);
console.log(`   Resultado: [ ${estadoCiudad} ]\n`);

console.log("=== FIN DE LA VERIFICACIÓN ===");

console.log("=== PRUEBA FUNCIONES DE AGRUPACIÓN Y RANKING ===\n");

// 1. Total vendido por cada ciudad (normalizado)
const porCiudad = totalPorCiudad(ventas);
console.log("Total por ciudad:");
console.log(porCiudad);
console.log("");

// 2. Unidades vendidas por producto
const porProducto = unidadesPorProducto(ventas);
console.log("Unidades por producto:");
console.log(porProducto);
console.log("");

// 3. Top K productos que más dinero generaron (ejemplo con k = 3)
const k = 3;
const topValor = topProductosPorValor(ventas, k);
console.log(`Top ${k} productos por valor:`);
console.log(topValor);
console.log("");


function normalizarOrdenado(lista) {
  return [...lista].map(String).sort((a, b) => a.localeCompare(b));
}

function verificarVersiones(nombreEscenario, ventas) {
  const resOriginal = normalizarOrdenado(clientesRecurrentes(ventas));
  const resSet = normalizarOrdenado(clientesRecurrentesSet(ventas));
  const resMap = normalizarOrdenado(clientesRecurrentesMap(ventas));

  const igualSet = JSON.stringify(resOriginal) === JSON.stringify(resSet);
  const igualMap = JSON.stringify(resOriginal) === JSON.stringify(resMap);

  console.log(`=== ${nombreEscenario} (${ventas.length} ventas) ===`);
  console.log("Total recurrentes (Original):", resOriginal.length);
  console.log("Original vs Set:", igualSet ? "OK (iguales)" : "DIFF");
  console.log("Original vs Map:", igualMap ? "OK (iguales)" : "DIFF");

  if (!igualSet || !igualMap) {
    console.error("Diferencia detectada:", { resOriginal, resSet, resMap });
  }
}

// 1. Prueba con datos del Día 1
verificarVersiones("Datos Día 1", ventas);

// 2. Prueba con 5.000 ventas generadas
const ventas5000 = generarVentas(5000);
verificarVersiones("5.000 ventas generadas", ventas5000);


const valoresPrueba = [
  { etiqueta: "Tarjeta regalo ($87.000)", valor: 87000 },
  { etiqueta: "Combo $61.000 (ej. 26.000 + 35.000)", valor: 61000 },
  { etiqueta: "Sin combinación posible ($500.000)", valor: 500000 }
];

for (const { etiqueta, valor } of valoresPrueba) {
  const resultado = comboRegaloOptimizado(catalogo, valor);
  console.log(`=== ${etiqueta} ===`);

  if (resultado) {
    const [a, b] = resultado;
    console.log(`Encontrado: ${a.producto} ($${a.precio}) + ${b.producto} ($${b.precio}) = $${a.precio + b.precio}`);
  } else {
    console.log("No existe combinación de dos productos distintos (null).");
  }
}

function generarVentasDiarias(cantidad, min = 250, max = 800) {
  const arr = new Array(cantidad);
  for (let i = 0; i < cantidad; i++) {
    arr[i] = Math.floor(Math.random() * (max - min + 1)) + min;
  }
  return arr;
}

function medirEjecucion(fn, datos, k) {
  const inicio = performance.now();
  const salida = fn(datos, k);
  const fin = performance.now();
  return {
    ms: Number((fin - inicio).toFixed(3)),
    salida
  };
}

function comprobarYComparar(etiqueta, datos, k = 7) {
  const bruta = medirEjecucion(mejorSemanaBruta, datos, k);
  const optima = medirEjecucion(mejorSemana, datos, k);

  const coinciden =
    bruta.salida !== null &&
    optima.salida !== null &&
    bruta.salida.total === optima.salida.totalMaximo &&
    bruta.salida.inicio === optima.salida.inicio;

  console.log(`\n=== ${etiqueta} (n = ${datos.length}, k = ${k}) ===`);
  console.log(`¿Coinciden total e inicio?: ${coinciden ? "SÍ" : "NO"}`);
  console.log(`Resultado ventana deslizante: total = ${optima.salida.totalMaximo}, inicio = día ${optima.salida.inicio}`);
  console.log(`Bruta O(n·k):        ${bruta.ms} ms`);
  console.log(`Ventana O(n):        ${optima.ms} ms`);

  if (optima.ms > 0) {
    console.log(`Aceleración aprox.:  ${(bruta.ms / optima.ms).toFixed(2)}x más rápida`);
  }
}

// 1. Datos de septiembre (k = 7)
comprobarYComparar("Septiembre (ventasDiarias)", ventas, 7);

// 2. 100.000 días aleatorios (k = 7)
const cienMilDias = generarVentasDiarias(100000, 250, 800);
comprobarYComparar("100.000 días aleatorios", cienMilDias, 7);


const preciosCatalogo = catalogo.map((item) => item.precio);
const presupuestosPrueba = [100000, 140000, 40000];

for (const presupuesto of presupuestosPrueba) {
  const parPrecios = parMasCercano(preciosCatalogo, presupuesto);
  const combo = comboMasCercanoAlPresupuesto(catalogo, presupuesto);

  console.log(`\n=== Presupuesto: $${presupuesto.toLocaleString("es-CO")} ===`);

  if (parPrecios && combo) {
    const [prodA, prodB] = combo;
    const total = prodA.precio + prodB.precio;
    console.log(`Precios elegidos: [${parPrecios[0]}, ${parPrecios[1]}]`);
    console.log(
      `Productos: ${prodA.producto} ($${prodA.precio}) + ${prodB.producto} ($${prodB.precio}) = $${total} (sobran $${presupuesto - total})`
    );
  } else {
    console.log("Sin combinación posible de dos productos dentro del presupuesto (null).");
  }
}