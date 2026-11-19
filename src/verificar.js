const { ventas } = require('./datos');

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
    topProductosPorValor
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