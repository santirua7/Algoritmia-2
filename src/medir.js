const { ventas } = require('./datos');

const {
  totalVendido,
  ventaMayor,
  totalPorCiudad,
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap
} = require("./analitica");

function asegurarContador(contador) {
  if (typeof contador.visitas !== "number") contador.visitas = 0;
  if (typeof contador.comparaciones !== "number") contador.comparaciones = 0;
  return contador;
}

function primeraVenta(ventas, contador = {}) {
  const stats = asegurarContador(contador);

  stats.comparaciones += 1;
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return null;
  }

  stats.visitas += 1;
  return ventas[0];
}

function generarVentas(n) {
  const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira", "medellín"];
  const clientes = ["C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08"];
  const catalogo = [
    { producto: "Origen Huila 500 g", precio: 42000 },
    { producto: "Origen Nariño 250 g", precio: 26000 },
    { producto: "Origen Sierra 500 g", precio: 45000 },
    { producto: "Prensa francesa", precio: 95000 },
    { producto: "Molino manual", precio: 120000 },
  ];

  const ventas = new Array(n);

  for (let i = 0; i < n; i++) {
    const item = catalogo[i % catalogo.length];
    const dia = String((i % 28) + 1).padStart(2, "0");

    ventas[i] = {
      id: i + 1,
      fecha: `2026-09-${dia}`,
      cliente: clientes[i % clientes.length],
      producto: item.producto,
      ciudad: ciudades[i % ciudades.length],
      cantidad: (i % 4) + 1,
      precio: item.precio,
    };
  }

  return ventas;
}

function medirFuncion(fn, datos) {
    const inicio = performance.now();
    const resultado = fn(datos);
    const fin = performance.now();
    return {
        ms: Number((fin - inicio).toFixed(3)),
        cantidad: Array.isArray(resultado) ? resultado.length : 0
    };
}

function ejecutarBenchmark(tamanos = [1000, 10000, 100000], limiteOriginal = 20000) {
    const filas = [];

    for (const n of tamanos) {
        const dataset = generarVentas(n);

        let originalInfo;
        if (n <= limiteOriginal) {
            const m = medirFuncion(clientesRecurrentes, dataset);
            originalInfo = `${m.ms} ms (${m.cantidad})`;
        } else {
            originalInfo = `Omitido (> ${limiteOriginal} por O(n²))`;
        }

        const setInfo = medirFuncion(clientesRecurrentesSet, dataset);
        const mapInfo = medirFuncion(clientesRecurrentesMap, dataset);

        filas.push({
            n,
            original: originalInfo,
            set: `${setInfo.ms} ms (${setInfo.cantidad})`,
            map: `${mapInfo.ms} ms (${mapInfo.cantidad})`
        });
    }

    console.table(filas);

    console.log("\n--- Tabla Markdown para documentar ---\n");
    console.log("| Ventas (n) | Original O(n²) | Set O(n) | Map O(n) |");
    console.log("| --- | --- | --- | --- |");
    for (const f of filas) {
        console.log(`| ${f.n.toLocaleString("es-CO")} | ${f.original} | ${f.set} | ${f.map} |`);
    }
}

ejecutarBenchmark([1000, 10000, 100000], 20000);


function medirOperaciones() {
  const tamanos = [100, 1000, 10000, 100000];
  const resultados = [];

  for (const n of tamanos) {
    const ventasN = generarVentas(n);

    const cPrimera = {};
    primeraVenta(ventasN, cPrimera);
    const opsPrimera = (cPrimera.visitas || 0) + (cPrimera.comparaciones || 0);

    const cTotal = {};
    totalVendido(ventasN, cTotal);
    const opsTotal = (cTotal.visitas || 0) + (cTotal.comparaciones || 0);

    const cMayor = {};
    ventaMayor(ventasN, cMayor);
    const opsMayor = (cMayor.visitas || 0) + (cMayor.comparaciones || 0);

    const cCiudad = {};
    totalPorCiudad(ventasN, cCiudad);
    const opsCiudad = (cCiudad.visitas || 0) + (cCiudad.comparaciones || 0);

    resultados.push({
      n,
      primeraVenta_visitas: cPrimera.visitas || 0,
      primeraVenta_comp: cPrimera.comparaciones || 0,
      primeraVenta_ops: opsPrimera,
      totalVendido_visitas: cTotal.visitas || 0,
      totalVendido_comp: cTotal.comparaciones || 0,
      totalVendido_ops: opsTotal,
      ventaMayor_visitas: cMayor.visitas || 0,
      ventaMayor_comp: cMayor.comparaciones || 0,
      ventaMayor_ops: opsMayor,
      totalPorCiudad_visitas: cCiudad.visitas || 0,
      totalPorCiudad_comp: cCiudad.comparaciones || 0,
      totalPorCiudad_ops: opsCiudad,
    });
  }

  console.table(resultados);
}

medirOperaciones();