
const { ventas } = require('./datos');

const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    clientesRecurrentes
} = require('./analitica');

const arregloCompleto = ventas;

const unSoloElemento = [ventas[0]];

const arregloVacio = [];

console.log("=== 1. PRUEBAS CON ARREGLO COMPLETO ===");
console.log("Total vendido:", totalVendido(arregloCompleto));
console.log("Unidades vendidas:", unidadesVendidas(arregloCompleto));
console.log("Venta mayor:", ventaMayor(arregloCompleto));
console.log("Ticket promedio:", ticketPromedio(arregloCompleto));
console.log("Ventas en Medellín:", ventasPorCiudad(arregloCompleto, "  MEDELLÍN "));

console.log("\n=== 2. PRUEBAS CON UN SOLO ELEMENTO ===");
console.log("Total vendido:", totalVendido(unSoloElemento));
console.log("Unidades vendidas:", unidadesVendidas(unSoloElemento));
console.log("Venta mayor:", ventaMayor(unSoloElemento));
console.log("Ticket promedio:", ticketPromedio(unSoloElemento));
console.log("Ventas en Medellín:", ventasPorCiudad(unSoloElemento, "Medellín"));

console.log("\n=== 3. PRUEBAS CON ARREGLO VACÍO ===");
console.log("Total vendido:", totalVendido(arregloVacio));
console.log("Unidades vendidas:", unidadesVendidas(arregloVacio));
console.log("Venta mayor:", ventaMayor(arregloVacio));
console.log("Ticket promedio:", ticketPromedio(arregloVacio));
console.log("Ventas en Medellín:", ventasPorCiudad(arregloVacio, "Medellín"));

///////////////////////Prueba de los datos///////////////////////////////

const resultado = clientesRecurrentes(ventas);
console.log("Clientes recurrentes (Día 1):", resultado);

const esperados = ["C01", "C02", "C03"];
const coincide =
  resultado.length === esperados.length &&
  esperados.every((c) => resultado.includes(c));

console.log("¿Verificación correcta?:", coincide);