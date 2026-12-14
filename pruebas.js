const { ventas } = require('./datos');

//propuesta para recorrer un arreglo dentro de una función

//propuesta 1: Metodos arreglados con funcion flecha
function totalVendidoM(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0) // Filtramos casos borde (cantidad > 0) ------------- Funcion flecha
        .reduce((acumulador, venta) => acumulador + valorVenta(venta), 0); // Sumamos usando valorVenta
}

//propuesta 2: Metodos arreglados sin funcion flecha
function totalVendidoM(ventas) {
    return ventas
        .filter(function(venta) {
            return venta.cantidad > 0;
        })
        .reduce(function(acumulador, venta) {
            return acumulador + valorVenta(venta);
        }, 0);
}

//propuesta 3: Ciclo for..of
function totalVendido(ventas) {
    let acumulador = 0;
    for (let venta of ventas) {         //para leer el for: "Para cada venta (en singular) que esté de (of) la lista ventas (en plural)... haz algo."
        if (venta.cantidad > 0) {
            acumulador += valorVenta(venta);
        }
    }
    return acumulador;
}

//propuesta 4: ciclo for
function calcularVentaTotal() {
    let acumuladorTotal = 0;

    for (let i = 0; i < ventas.length; i++) {
        if (ventas[i].cantidad > 0) {
            acumuladorTotal += valorVenta(ventas[i]); 
        }
    }

    return acumuladorTotal;
}


// Ajusta las rutas de importación según cómo tengas organizados tus archivos
// import { ventasDia1 } from './datosDia1.js';
// import { generarVentas } from './generador.js';
// import { clientesRecurrentesOriginal, clientesRecurrentesSet, comprasPorCliente, recurrentesDesdeMap } from './analitica.js';

function clientesRecurrentesMap(ventas) {
  const mapa = comprasPorCliente(ventas);
  return recurrentesDesdeMap(mapa, 2);
}

function normalizarOrdenado(lista) {
  return [...lista].map(String).sort((a, b) => a.localeCompare(b));
}

function verificarVersiones(nombreEscenario, ventas) {
  const resOriginal = normalizarOrdenado(clientesRecurrentesOriginal(ventas));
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
verificarVersiones("Datos Día 1", ventasDia1);

// 2. Prueba con 5.000 ventas generadas
const ventas5000 = generarVentas(5000);
verificarVersiones("5.000 ventas generadas", ventas5000);

module.exports = {
    clientesRecurrentesMap,
    normalizarOrdenado,
    verificarVersiones
};



