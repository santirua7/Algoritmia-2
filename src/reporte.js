const { performance } = require("perf_hooks");
const { catalogo } = require("./catalogo");
const { ventas, ventasDiarias } = require("./datos");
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
    totalVendido,
    clientesRecurrentesSet,
    comboRegaloOptimizado,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemana,
    parMasCercano
} = require("./analitica");

function formatoCOP(valor = 0) {
    const numeroSeguro = Number.isFinite(valor) ? valor : 0;
    return numeroSeguro.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 2,
    });
}

function imprimirEncabezado(titulo) {
    const linea = "=".repeat(54);
    console.log(`\n${linea}`);
    console.log(titulo.toUpperCase());
    console.log(linea);
}

function imprimirFila(etiqueta, valor, anchoEtiqueta = 28, anchoValor = 20) {
    const colIzq = String(etiqueta).padEnd(anchoEtiqueta, " ");
    const colDer = String(valor).padStart(anchoValor, " ");
    console.log(`${colIzq} | ${colDer}`);
}

function calcularMontoVentaMayor(listaVentas) {
    const mayor = ventaMayor(listaVentas);
    if (!mayor) return 0;
    return valorVenta ? valorVenta(mayor) : (mayor.cantidad ?? 0) * (mayor.precio ?? 0);
}

function imprimirResumenDia(titulo, listaVentas) {
    imprimirEncabezado(titulo);
    imprimirFila("Total vendido", formatoCOP(totalVendidoM(listaVentas)), 28, 20);
    imprimirFila("Unidades vendidas", `${unidadesVendidasM(listaVentas)} und.`, 28, 20);
    imprimirFila("Ticket promedio", formatoCOP(ticketPromedio(listaVentas)), 28, 20);
    imprimirFila("Venta Mayor", formatoCOP(calcularMontoVentaMayor(listaVentas)), 28, 20);
}

function resolverProductosPorPrecios(listaCatalogo, parPrecios) {
    if (!Array.isArray(listaCatalogo) || !Array.isArray(parPrecios) || parPrecios.length < 2) {
        return null;
    }

    const [p1, p2] = parPrecios;
    const indicesUsados = new Set();

    const prod1 = listaCatalogo.find((item, idx) => {
        if (item.precio === p1 && !indicesUsados.has(idx)) {
            indicesUsados.add(idx);
            return true;
        }
        return false;
    });

    const prod2 = listaCatalogo.find((item, idx) => {
        if (item.precio === p2 && !indicesUsados.has(idx)) {
            indicesUsados.add(idx);
            return true;
        }
        return false;
    });

    return prod1 && prod2 ? [prod1, prod2] : null;
}

function generarVentasSinteticas(cantidad, listaCatalogo = catalogo) {
    const ciudades = ["Medellín", "Bogotá", "Cali", "Barranquilla", "Pereira"];
    const clientes = [
        "Valentina Restrepo",
        "Mateo Gómez",
        "Sofía Cardona",
        "Andrés Montoya",
        "Camila López",
        "Sebastián Ruiz",
        "Laura Osorio",
        "Juan Vélez",
        "Daniela Ortiz",
        "Tomás Herrera"
    ];
    const productosBase = Array.isArray(listaCatalogo) && listaCatalogo.length > 0
        ? listaCatalogo
        : [{ producto: "Origen Nariño 250 g", precio: 26000 }];

    const generadas = new Array(cantidad);
    for (let i = 0; i < cantidad; i++) {
        const prod = productosBase[i % productosBase.length];
        const cliente = clientes[(i * 7 + (i % 5)) % clientes.length];
        const ciudad = ciudades[(i * 3) % ciudades.length];
        const dia = String((i % 30) + 1).padStart(2, "0");
        const cantidadVendida = (i % 4) + 1;

        generadas[i] = {
            id: i + 1,
            fecha: `2026-09-${dia}`,
            cliente,
            ciudad,
            producto: prod.producto,
            precio: prod.precio,
            cantidad: cantidadVendida
        };
    }

    return generadas;
}

function generarVentasDiariasSinteticas(cantidadDias, min = 250, max = 800) {
    const serie = new Array(cantidadDias);
    for (let i = 0; i < cantidadDias; i++) {
        serie[i] = Math.floor(Math.random() * (max - min + 1)) + min;
    }
    return serie;
}

function parsearArgumentosCLI(argv = process.argv.slice(2)) {
    const primerArg = argv[0];

    if (!primerArg) {
        return { modo: "real", cantidad: null };
    }

    const cantidad = Number(primerArg);
    if (Number.isInteger(cantidad) && cantidad > 0) {
        return { modo: "sintetico", cantidad };
    }

    console.warn(`Argumento "${primerArg}" no válido. Se usarán los datos reales por defecto.`);
    return { modo: "real", cantidad: null };
}

function generarReporte({
    listaVentas = ventas,
    listaVentasDiarias = ventasDiarias,
    listaCatalogo = catalogo,
    valorComboRegalo = 87000,
    presupuestoCorporativo = 100000,
    tamanoVentana = 7,
    origenDatos = "Datos reales"
} = {}) {
    const tInicio = performance.now();

    console.log("======================================================");
    console.log("          CAFÉ ORIGEN v1.0 — REPORTE EJECUTIVO        ");
    console.log("======================================================");
    console.log(`Fuente de datos: ${origenDatos} | Ventas: ${listaVentas.length}`);

    // 1. Resumen general
    const montoVentaMayor = calcularMontoVentaMayor(listaVentas);
    imprimirEncabezado("1. Resumen general");
    imprimirFila("Total ventas:", formatoCOP(totalVendidoM(listaVentas)));
    imprimirFila("Total unidades vendidas:", `${unidadesVendidasM(listaVentas)} und.`);
    imprimirFila("Ticket promedio:", formatoCOP(ticketPromedio(listaVentas)));
    imprimirFila("Venta mayor:", formatoCOP(montoVentaMayor));

    // 2. Ventas por ciudad
    imprimirEncabezado("2. Ventas por ciudad");
    imprimirFila("Ciudad", "Total Vendido", 24, 22);
    console.log("-".repeat(49));
    for (const [ciudad, total] of totalPorCiudad(listaVentas)) {
        imprimirFila(ciudad, formatoCOP(total), 24, 22);
    }

    // 3. Unidades por producto
    imprimirEncabezado("3. Unidades por producto");
    imprimirFila("Producto", "Unidades", 28, 18);
    console.log("-".repeat(49));
    for (const [producto, unidades] of Object.entries(unidadesPorProducto(listaVentas))) {
        imprimirFila(producto, unidades, 28, 18);
    }

    // 4. Top 3 productos por valor
    imprimirEncabezado("4. Top 3 productos por valor");
    topProductosPorValor(listaVentas, 3).forEach(([producto, totalDinero], index) => {
        imprimirFila(`#${index + 1} ${producto}`, formatoCOP(totalDinero), 28, 20);
    });

    // 5. Resúmenes por fecha específica
    const fechaConVentas = "2026-09-04";
    const fechaSinVentas = "2020-01-01";
    imprimirResumenDia(`5a. Resumen día con ventas (${fechaConVentas})`, ventasDelDia(listaVentas, fechaConVentas));
    imprimirResumenDia(`5b. Resumen día sin ventas (${fechaSinVentas})`, ventasDelDia(listaVentas, fechaSinVentas));

    // 6. Clientes recurrentes (Set)
    const recurrentes = Array.from(clientesRecurrentesSet(listaVentas));
    imprimirEncabezado("6. Clientes recurrentes");
    console.log(recurrentes.length > 0 ? recurrentes.join(", ") : "Ninguno registrado.");

    // 7. Producto estrella por ciudad (Map anidados)
    const estrellaPorCiudad = productoEstrellaPorCiudad(listaVentas);
    imprimirEncabezado("7. Producto estrella por ciudad");
    const ciudades = Object.keys(estrellaPorCiudad);
    if (ciudades.length === 0) {
        console.log("Sin datos por ciudad.");
    } else {
        imprimirFila("Ciudad", "Producto Estrella", 22, 26);
        console.log("-".repeat(51));
        for (const ciudad of ciudades) {
            const info = estrellaPorCiudad[ciudad];
            const etiquetaProducto = typeof info === "object" && info !== null
                ? `${info.producto} (${info.apariciones})`
                : String(info);
            imprimirFila(ciudad, etiquetaProducto, 22, 26);
        }
    }

    // 8. Combo de regalo sugerido (Map de complementos O(n))
    const comboRegalo = comboRegaloOptimizado(listaCatalogo, valorComboRegalo);
    imprimirEncabezado(`8. Combo de regalo sugerido (${formatoCOP(valorComboRegalo)})`);
    if (Array.isArray(comboRegalo) && comboRegalo.length === 2) {
        const [a, b] = comboRegalo;
        imprimirFila(a.producto, formatoCOP(a.precio), 28, 20);
        imprimirFila(b.producto, formatoCOP(b.precio), 28, 20);
        console.log("-".repeat(51));
        imprimirFila("Total combo", formatoCOP(a.precio + b.precio), 28, 20);
    } else {
        console.log("No disponible para el monto indicado.");
    }

    // 9. Cliente para cupón (primer cliente único con Map)
    const clienteCupon = primerClienteUnico(listaVentas);
    imprimirEncabezado("9. Cliente para cupón (primera compra única)");
    console.log(clienteCupon ? `Cliente seleccionado: ${clienteCupon}` : "Sin candidato elegible.");

    // 10. Mejor semana (ventana deslizante O(n))
    const rachaSemana = mejorSemana(listaVentasDiarias, tamanoVentana);
    imprimirEncabezado(`10. Mejor semana (ventana de ${tamanoVentana} días)`);
    if (rachaSemana) {
        const fin = rachaSemana.inicio + tamanoVentana - 1;
        imprimirFila("Rango de días (índice)", `Día ${rachaSemana.inicio} al día ${fin}`, 28, 20);
        imprimirFila("Total máximo (en miles)", rachaSemana.totalMaximo, 28, 20);
    } else {
        console.log("Datos insuficientes para calcular la mejor semana.");
    }

    // 11. Combo corporativo por presupuesto (dos punteros)
    const precios = listaCatalogo.map((item) => item.precio);
    const parPresupuesto = parMasCercano(precios, presupuestoCorporativo);
    const productosPresupuesto = resolverProductosPorPrecios(listaCatalogo, parPresupuesto);
    imprimirEncabezado(`11. Combo corporativo (presupuesto ${formatoCOP(presupuestoCorporativo)})`);
    if (productosPresupuesto) {
        const [pA, pB] = productosPresupuesto;
        imprimirFila(pA.producto, formatoCOP(pA.precio), 28, 20);
        imprimirFila(pB.producto, formatoCOP(pB.precio), 28, 20);
        console.log("-".repeat(51));
        imprimirFila("Total sugerido", formatoCOP(pA.precio + pB.precio), 28, 20);
    } else {
        console.log("Sin combinación dentro del presupuesto.");
    }

    // 12. Verificación de contadores de operaciones
    imprimirEncabezado("12. Contadores de operaciones");
    const cTotal = {};
    const total = totalVendido(listaVentas, cTotal);

    const cMayor = {};
    const mayor = ventaMayor(listaVentas, cMayor);

    const cCiudad = {};
    const porCiudad = totalPorCiudad(listaVentas, cCiudad);

    console.log("Total vendido:", formatoCOP(total), "| Contador:", cTotal);
    console.log("Venta mayor:", mayor ? `${mayor.producto} (${formatoCOP(calcularMontoVentaMayor([mayor]))})` : null, "| Contador:", cMayor);
    console.log("Por ciudad:", Object.fromEntries(porCiudad), "| Contador:", cCiudad);

    const duracionMs = (performance.now() - tInicio).toFixed(2);
    console.log(`\nTiempo total de generación del reporte: ${duracionMs} ms`);
    console.log("======================================================\n");

    return {
        clientesRecurrentes: recurrentes,
        productoEstrellaPorCiudad: estrellaPorCiudad,
        comboRegaloSugerido: comboRegalo,
        clienteParaCupon: clienteCupon,
        mejorSemana: rachaSemana,
        presupuestoCorporativo: {
            presupuesto: presupuestoCorporativo,
            precios: parPresupuesto,
            productos: productosPresupuesto
        },
        tiempoEjecucionMs: Number(duracionMs)
    };
}

if (require.main === module) {
    const { modo, cantidad } = parsearArgumentosCLI();

    if (modo === "sintetico") {
        const ventasGeneradas = generarVentasSinteticas(cantidad, catalogo);
        const seriesGeneradas = generarVentasDiariasSinteticas(Math.max(cantidad, 30));
        generarReporte({
            listaVentas: ventasGeneradas,
            listaVentasDiarias: seriesGeneradas,
            origenDatos: `Sintético (${cantidad} ventas)`
        });
    } else {
        generarReporte({
            listaVentas: ventas,
            listaVentasDiarias: ventasDiarias,
            origenDatos: "Datos reales (Día 1)"
        });
    }
}

module.exports = {
    generarReporte,
    generarVentasSinteticas,
    parsearArgumentosCLI
};