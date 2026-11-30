const { ventas } = require('./datos');

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

// 1. Calcula el total vendido en dinero        
function totalVendido(ventas) {
    let acumulador = 0;
    for (let venta of ventas) {         //para leer el for: "Para cada venta (en singular) que esté de (of) la lista ventas (en plural)... haz algo."
        if (venta.cantidad > 0) {
            acumulador += valorVenta(venta);
        }
    }
    return acumulador;
}

// 2. Calcula el total de unidades físicas vendidas
function unidadesVendidas(ventas) {
    let totalUnidades = 0;
    for (let venta of ventas) {
        if (venta.cantidad > 0) {
            totalUnidades += venta.cantidad;
        }
    }
    return totalUnidades;
}

// 3. Encuentra la venta mayor y devuelve el objeto/registro completo
function ventaMayor(ventas) {
    let mayorValor = -1;
    let registroMaximo = null;

    for (let venta of ventas) {
        if (venta.cantidad > 0) {
            let valorActual = valorVenta(venta);
            
            if (valorActual > mayorValor) {
                mayorValor = valorActual;
                registroMaximo = venta; // Se guarda el objeto entero
            }
        }
    }
    return registroMaximo;
}

// 4. Ticket promedio
function ticketPromedio(ventas){
    let acumuladorDinero=0;
    let transaccionesValidas=0;

    for(let venta of ventas){
        if (venta.cantidad>0){
            acumuladorDinero += valorVenta(venta);
            transaccionesValidas += 1;
        }
    }
    
    if (transaccionesValidas == 0){
        return 0;
    }
    return acumuladorDinero / transaccionesValidas;
}

// 5. Ventas por ciudades
function ventasPorCiudad(ventas, ciudadBuscada){
    let totalCiudad = 0;
    let ciudadLimpiaBuscada = ciudadBuscada.trim().toLowerCase();

    for(let venta of ventas){
        if (venta.cantidad>0){
            let ciudadVentaActual = venta.ciudad.trim().toLowerCase();
            if (ciudadVentaActual == ciudadLimpiaBuscada){
                totalCiudad += valorVenta(venta);
            }
        }
    }
    return totalCiudad;
}

// 1. Total vendido con .filter() y .reduce()
function totalVendidoM(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0) // Filtramos casos borde (cantidad > 0) ------------- Funcion flecha
        .reduce((acumulador, venta) => acumulador + valorVenta(venta), 0); // Sumamos usando valorVenta
}

// 2. Unidades vendidas con .filter() y .reduce()
function unidadesVendidasM(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0)
        .reduce((acumulador, venta) => acumulador + venta.cantidad, 0);
}

// 3. Ventas por ciudad con .filter() y .reduce() 
function ventasPorCiudadM(ventas, ciudadBuscada) {
    let ciudadLimpiaBuscada = ciudadBuscada.trim().toLowerCase();

    return ventas
        .filter(venta => venta.cantidad > 0)
        .filter(venta => venta.ciudad.trim().toLowerCase() === ciudadLimpiaBuscada)
        .reduce((acumulador, venta) => acumulador + valorVenta(venta), 0);
}

// 6. Devuelve un objeto con el total vendido por cada ciudad (agrupando y normalizando)
function totalPorCiudad(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0) // Ignoramos ventas con cantidad 0
        .reduce((acumulador, venta) => {
            // Normalizamos el nombre de la ciudad (quitamos espacios y pasamos a minúsculas, o capitalizado)
            let ciudadLimpia = venta.ciudad.trim().toLowerCase();

            // Si la ciudad aún no existe en nuestro objeto acumulador, la inicializamos en 0
            if (!acumulador[ciudadLimpia]) {
                acumulador[ciudadLimpia] = 0;
            }

            // Sumamos el valor de la venta a la ciudad correspondiente
            acumulador[ciudadLimpia] += valorVenta(venta);

            return acumulador;
        }, {}); // Iniciamos con un objeto vacío {}
}
// 7. Devuelve un objeto con el total de unidades vendidas agrupadas por producto
function unidadesPorProducto(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0) // Ignoramos registros con cantidad 0
        .reduce((acumulador, venta) => {
            // Normalizamos el nombre del producto para evitar duplicados por espacios o mayúsculas
            let productoLimpio = venta.producto.trim().toLowerCase();

            // Si el producto aún no existe en el diccionario, lo inicializamos en 0
            if (!acumulador[productoLimpio]) {
                acumulador[productoLimpio] = 0;
            }

            // Sumamos las unidades físicas (cantidad) de esa venta
            acumulador[productoLimpio] += venta.cantidad;

            return acumulador;
        }, {}); // Iniciamos con un objeto diccionario vacío
}
// 8. Devuelve los k productos que más dinero generaron, de mayor a menor
function topProductosPorValor(ventas, k) {
    // Paso 1: Agrupar y sumar el dinero total por cada producto usando un diccionario
    let diccionarioDinero = ventas
        .filter(venta => venta.cantidad > 0)
        .reduce((acumulador, venta) => {
            let productoLimpio = venta.producto.trim().toLowerCase();

            if (!acumulador[productoLimpio]) {
                acumulador[productoLimpio] = 0;
            }

            acumulador[productoLimpio] += valorVenta(venta);
            return acumulador;
        }, {});

    // Paso 2: Convertir el objeto diccionario en un arreglo de pares [producto, totalDinero]
    let listaProductos = Object.entries(diccionarioDinero);

    // Paso 3: Ordenar de mayor a menor asegurando no mutar el arreglo original (usando [...].sort())
    let listaOrdenada = [...listaProductos].sort((a, b) => {
        return b[1] - a[1]; // b[1] - a[1] ordena de mayor (descendente)
    });

    // Paso 4: Tomar únicamente los primeros 'k' elementos solicitados
    let topK = listaOrdenada.slice(0, k);

    return topK;
}

// Filtra y devuelve las ventas que corresponden a una fecha específica
function ventasDelDia(ventas, fecha) {
    if (!Array.isArray(ventas) || !fecha) {
        return [];
    }

    const fechaLimpia = String(fecha).trim();

    return ventas.filter((venta) => {
        if (!venta || !venta.fecha) return false;
        return String(venta.fecha).trim() === fechaLimpia;
    });
}

// Exportamos las funciónes
module.exports = {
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
    ventasDelDia
};