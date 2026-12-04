const { ventas } = require('./datos');
const {
    totalVendidoM,
    unidadesVendidasM,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    valorVenta,
    totalVendido
} = require('./analitica');

function formatoCOP(valor=0){
    const numeroSeguro = Number.isFinite(valor) ? valor : 0;    
    return numeroSeguro.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 2,
    });
}

function imprimirEncabezado(titulo){
    const linea = "=".repeat(54);
    console.log(`\n${linea}`);
    console.log(titulo.toUpperCase());
    console.log(linea);    
}

function imprimirFila(etiqueta, valor, anchoEtiqueta = 28, anchoValor = 20){
    const colIzq = String(etiqueta).padEnd(anchoEtiqueta, " ");
    const colDer = String(valor).padStart(anchoValor, " ");
    console.log(`${colIzq} | ${colDer}`);
}

//Resumen general

imprimirEncabezado("1. Resumen general")
imprimirFila("Total ventas: ", formatoCOP(totalVendidoM(ventas)));
imprimirFila("Total unidades vendidas: ", unidadesVendidasM(ventas));
imprimirFila("Ticket promedio: ", formatoCOP(ticketPromedio(ventas)));

const montoVentaMayor = calcularMontoVentaMayor(ventas);

console.log("--- 1. RESUMEN GENERAL ---");

console.log(`Total vendido:     ${formatoCOP(totalVendidoM(ventas))}`);
console.log(`Unidades vendidas: ${unidadesVendidasM(ventas)}`);
console.log(`Ticket promedio:   ${formatoCOP(ticketPromedio(ventas))} `);
console.log(`Venta mayor:       ${formatoCOP(montoVentaMayor)}`);  
//operador ternario, "¿mayorVenta es un objeto real (y no null)?"
console.log("");

//2. Ventas por ciudad
imprimirEncabezado("2. Ventas por ciudad");
imprimirFila("Ciudad", "Total Vendido", 24, 22);
console.log("-".repeat(49));
for(const [ciudad, total] of totalPorCiudad(ventas)){
    imprimirFila(ciudad, formatoCOP(total), 24,22);
}

//3. Unidades por producto
imprimirEncabezado("3. Unidades por producto");
imprimirFila("Producto", "Unidades", 28, 18);
console.log("-".repeat(49));
for (const [producto, unidades] of Object.entries(unidadesPorProducto(ventas))){
    imprimirFila(producto, unidades, 28, 18);
}

//4. Top 3 productos por valor
imprimirEncabezado("4. Top 3 productos por valor");
topProductosPorValor(ventas, 3).forEach(([producto, totalDinero], index) => {
    imprimirFila(`#${index+1} ${producto}`, formatoCOP(totalDinero), 28,20);
});

function calcularMontoVentaMayor(listaVentas) {
    const mayor = ventaMayor(listaVentas);
    if (!mayor) return 0;
    return valorVenta ? valorVenta(mayor) : (mayor.cantidad ?? 0) * (mayor.precio ?? 0); //operador ternario
}

function imprimirResumenDia(titulo, listaVentas){
    imprimirEncabezado(titulo);
    imprimirFila("Total vendido", formatoCOP(totalVendidoM(listaVentas)), 28, 20);
    imprimirFila("Unidades vendidas", `${unidadesVendidasM(listaVentas)} und.`, 28,20);
    imprimirFila("Ticket promedio", formatoCOP(ticketPromedio(listaVentas)), 28, 20);
    imprimirFila("Venta Mayor", formatoCOP(calcularMontoVentaMayor(listaVentas)), 28, 20);
}

const fechaConVentas = "2026-09-04";
const fechaSinVentas = "2020-01-01";
imprimirResumenDia(`Resumen dia con ventas (${fechaConVentas})`, ventasDelDia(ventas, fechaConVentas));
imprimirResumenDia(`Resumen dia sin ventas (${fechaSinVentas})`, ventasDelDia(ventas, fechaSinVentas));


const cTotal ={};
const total = totalVendido(ventas, cTotal);

const cMayor = {};
const mayor = ventaMayor(ventas, cMayor);

const cCiudad = {};
const porCiudad = totalPorCiudad(ventas, cCiudad);

console.log("Total vendido:", total, "|Contador: ", cTotal);
console.log("Venta mayor", mayor, "| Contador: ", cMayor);
console.log("Por ciudad", Object.fromEntries(porCiudad), "| Contador: ", cCiudad);//Object.fromEntries convierte el map en un objeto plano
