
const { ventas } = require('./datos');

const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
} = require('./analitica');
/*
console.log("=== CANTIDAD DE REGISTROS ===");
console.log(ventas.length);

console.log("\n=== PRIMER REGISTRO ===");
console.log(ventas[0]);

console.log("\n=== ÚLTIMO REGISTRO ===");
console.log(ventas[ventas.length - 1]);

console.log("\n=== PRODUCTO EN LA POSICIÓN 4 (Índice 4) ===");  
console.log(ventas[4].producto); 

console.log("\n=== TABLA COMPLETA DE VENTAS ===");
console.table(ventas); */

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

