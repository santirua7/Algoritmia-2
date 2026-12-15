const { ventas } = require('./src/datos');
const { catalogo } = require('./src/catalogo');
const { generarVentasSinteticas } = require("./src/reporte");
const { generarVentas } = require("./src/generador");
const {
  valorVenta,
  unidadesVendidasM,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  clientesRecurrentes,
  clientesRecurrentesMap,
  clientesRecurrentesSet,
  comboRegaloOptimizado,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemana,
  parMasCercano,
  comprasPorCliente,
  recurrentesDesdeMap
} = require("./src/analitica");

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

module.exports = {
    clientesRecurrentesMap,
    normalizarOrdenado,
    verificarVersiones
};

// --- Implementaciones de referencia v0.1 ---
function clientesRecurrentesV01(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    let conteo = 0;
    for (let j = 0; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente) {
        conteo++;
      }
    }
    if (conteo > 1 && !recurrentes.includes(ventas[i].cliente)) {
      recurrentes.push(ventas[i].cliente);
    }
  }
  return recurrentes;
}

function primerClienteUnicoV01(ventas) {
  for (let i = 0; i < ventas.length; i++) {
    let conteo = 0;
    for (let j = 0; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente) {
        conteo++;
      }
    }
    if (conteo === 1) {
      return ventas[i].cliente;
    }
  }
  return null;
}

function mejorSemanaV01(dias, k = 7) {
  let mejorSuma = -Infinity;
  let mejorInicio = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = 0; j < k; j++) {
      suma += dias[i + j];
    }
    if (suma > mejorSuma) {
      mejorSuma = suma;
      mejorInicio = i;
    }
  }
  return { totalMaximo: mejorSuma, inicio: mejorInicio };
}

function generarSerieDiaria(n) {
  return Array.from({ length: n }, (_, i) => 250 + ((i * 37) % 550));
}

// --- Ejecución silenciosa (sin console.log por fila) para medir cómputo puro ---
function ejecutarMotorV01(ventas, serieDiaria) {
  totalVendidoM(ventas);
  unidadesVendidasM(ventas);
  ventaMayor(ventas);
  ticketPromedio(ventas);
  totalPorCiudad(ventas);
  unidadesPorProducto(ventas);
  topProductosPorValor(ventas, 3);
  clientesRecurrentesV01(ventas);
  primerClienteUnicoV01(ventas);
  mejorSemanaV01(serieDiaria, 7);
}

function ejecutarMotorV10(ventas, serieDiaria) {
  totalVendidoM(ventas);
  unidadesVendidasM(ventas);
  ventaMayor(ventas);
  ticketPromedio(ventas);
  totalPorCiudad(ventas);
  unidadesPorProducto(ventas);
  topProductosPorValor(ventas, 3);
  clientesRecurrentesSet(ventas);
  productoEstrellaPorCiudad(ventas);
  comboRegaloOptimizado(catalogo, 87000);
  primerClienteUnico(ventas);
  mejorSemana(serieDiaria, 7);
  parMasCercano(catalogo.map((p) => p.precio), 100000);
}

function medir(fn, ventas, serie) {
  const t0 = performance.now();
  fn(ventas, serie);
  const t1 = performance.now();
  return Number((t1 - t0).toFixed(2));
}

for (const n of [10000, 100000]) {
  const ventasPrueba = generarVentasSinteticas(n, catalogo);
  const seriePrueba = generarSerieDiaria(n);

  const msV01 = medir(ejecutarMotorV01, ventasPrueba, seriePrueba);
  const msV10 = medir(ejecutarMotorV10, ventasPrueba, seriePrueba);
  const factor = (msV01 / msV10).toFixed(1);

  console.log(`\n=== Escala n = ${n.toLocaleString("es-CO")} ventas ===`);
  console.log(`Reporte v0.1: ${msV01} ms`);
  console.log(`Reporte v1.0: ${msV10} ms`);
  console.log(`Mejora:       ${factor}x más rápido`);
}




