const { ventas } = require('./datos');

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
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

///////////////////////IMPLEMENTACION INSTRUMENTADA//////////////////

function asegurarContador(contador){
    if (typeof contador.visitas !== "number") contador.visitas = 0;
    if (typeof contador.comparaciones !== "number") contador.comparaciones = 0;
    return contador;
}

function totalVendido(ventas,  contador = {}){

    const stats = asegurarContador(contador);
    let total = 0;

    for (let i = 0; i < ventas.length; i++) {
        const venta = ventas[i];
        stats.visitas +=1;

        const cantidad = Number(venta.cantidad) || 0;
        const precio = Number(venta.precio) || 0;
        total += cantidad * precio;
    }
    return total;
}

function ventaMayor(ventas, contador = {}){
    const stats = asegurarContador(contador);
    let mejorVenta = null;
    let mayorMonto= -Infinity;

    for (let i=0; i < ventas.length; i++){
        const venta = ventas[i];
        stats.visitas += 1;

        const montoActual = (Number(venta.cantidad) || 0) * (Number(venta.precio) || 0);

        stats.comparaciones += 1;
        if (montoActual > mayorMonto) {
            mayorMonto = montoActual;
            mejorVenta = venta;
        }
    }

    return mejorVenta;
}

function  totalPorCiudad(ventas, contador = {}){
    const stats = asegurarContador(contador);
    const totalesPorCiudad = new Map();

    for (let i = 0; i < ventas.length; i++){
        const venta = ventas[i];
        stats.visitas += 1;

        const ciudad = venta.ciudad ?? "Sin ciudad"; // operador ?? (nullish coalescing), verifica si el dato que entra es null o undifined.
        const monto = (Number(venta.cantidad) || 0 )*(Number(venta.precio) || 0);

        stats.comparaciones += 1;
        if (totalesPorCiudad.has(ciudad)){ //si la ciudad ya esta registrada.
            totalesPorCiudad.set(ciudad, totalesPorCiudad.get(ciudad) + monto);
        } else {
            totalesPorCiudad.set(ciudad, monto);
        }
    }

    return totalesPorCiudad;
}

function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

function generarVentas(n) {
  const lista = [];
  for (let i = 0; i < n; i++) {
    // Genera clientes variados y algunos recurrentes
    const idCliente = i % 7 === 0 ? `C${String((i % 20) + 1).padStart(2, "0")}` : `U${i}`;
    lista.push({ id: i + 1, cliente: idCliente, monto: 10000 + (i % 50) * 1000 });
  }
  return lista;
}

const tamanios = [1000, 2000, 4000, 8000, 16000];

for (const n of tamanios) {
  const muestra = generarVentas(n);
  const etiqueta = `clientesRecurrentes n=${n}`;
  console.time(etiqueta);
  clientesRecurrentes(muestra);
  console.timeEnd(etiqueta);
}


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
    ventasDelDia,
    asegurarContador,
    clientesRecurrentes
};