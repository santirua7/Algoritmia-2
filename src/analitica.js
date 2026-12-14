const { ventas } = require('./datos');
const {catalogo} = require('./catalogo');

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

function clientesRecurrentesSet(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return [];
  }

  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    const clienteId = venta?.clienteId;

    if (clienteId === undefined || clienteId === null) {
      continue;
    }

    if (vistos.has(clienteId)) {
      recurrentes.add(clienteId);
    } else {
      vistos.add(clienteId);
    }
  }

  return [...recurrentes];
}


function comprasPorCliente(ventas) {
  const conteo = new Map();

  if (!Array.isArray(ventas) || ventas.length === 0) {
    return conteo;
  }

  for (const venta of ventas) {
    const clienteId = venta?.clienteId;

    if (clienteId === undefined || clienteId === null) {
      continue;
    }

    conteo.set(clienteId, (conteo.get(clienteId) ?? 0) + 1);
  }

  return conteo;
}

function recurrentesDesdeMap(mapaCompras, minimoCompras = 2) {
  const recurrentes = [];

  if (!(mapaCompras instanceof Map) || mapaCompras.size === 0) {
    return recurrentes;
  }

  for (const [clienteId, totalCompras] of mapaCompras.entries()) {
    if (totalCompras >= minimoCompras) {
      recurrentes.push(clienteId);
    }
  }

  return recurrentes;
}

function clientesRecurrentesMap(ventas) {
  const mapaCompras = comprasPorCliente(ventas);
  return recurrentesDesdeMap(mapaCompras, 2);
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
  clientesRecurrentesSet(muestra);
  console.timeEnd(etiqueta);
  
}


function comboRegalo(catalogo, valor) {
  if (!Array.isArray(catalogo) || catalogo.length < 2 || typeof valor !== "number") {
    return null;
  }

  for (let i = 0; i < catalogo.length; i++) {
    const itemA = catalogo[i];
    if (!itemA || typeof itemA.precio !== "number") {
      continue;
    }

    for (let j = i + 1; j < catalogo.length; j++) {
      const itemB = catalogo[j];
      if (!itemB || typeof itemB.precio !== "number") {
        continue;
      }

      const esMismoProducto =
        (itemA.id && itemB.id && itemA.id === itemB.id) ||
        (itemA.producto && itemB.producto && itemA.producto === itemB.producto);

      if (!esMismoProducto && itemA.precio + itemB.precio === valor) {
        return [itemA, itemB];
      }
    }
  }

  return null;
}

function comboRegaloOptimizado(catalogo, valor) {
  if (!Array.isArray(catalogo) || catalogo.length < 2 || typeof valor !== "number") {
    return null;
  }

  // Guarda precio -> objeto producto ya recorrido
  const vistosPorPrecio = new Map();

  for (const item of catalogo) {
    if (!item || typeof item.precio !== "number") {
      continue;
    }

    const complemento = valor - item.precio;

    if (vistosPorPrecio.has(complemento)) {
      const candidato = vistosPorPrecio.get(complemento);

      const esMismoProducto =
        (candidato.id && item.id && candidato.id === item.id) ||
        (candidato.producto && item.producto && candidato.producto === item.producto);

      if (!esMismoProducto) {
        return [candidato, item];
      }
    }

    // Guarda el primer producto visto para este precio (sin sobrescribir si ya existe)
    if (!vistosPorPrecio.has(item.precio)) {
      vistosPorPrecio.set(item.precio, item);
    }
  }

  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const resultado = {};

  if (!Array.isArray(ventas) || ventas.length === 0) {
    return resultado;
  }

  // ciudad -> Map(producto -> cantidad de apariciones)
  const conteoPorCiudad = new Map();

  for (const venta of ventas) {
    if (!venta || typeof venta !== "object") {
      continue;
    }

    const ciudad = venta.ciudad;
    const producto = venta.producto ?? venta.nombreProducto;

    if (!ciudad || !producto) {
      continue;
    }

    if (!conteoPorCiudad.has(ciudad)) {
      conteoPorCiudad.set(ciudad, new Map());
    }

    const conteoProductos = conteoPorCiudad.get(ciudad);
    conteoProductos.set(producto, (conteoProductos.get(producto) ?? 0) + 1);
  }

  for (const [ciudad, conteoProductos] of conteoPorCiudad.entries()) {
    let estrella = null;
    let maxApariciones = 0;

    for (const [producto, apariciones] of conteoProductos.entries()) {
      if (apariciones > maxApariciones) {
        maxApariciones = apariciones;
        estrella = producto;
      }
    }

    resultado[ciudad] = {
      producto: estrella,
      apariciones: maxApariciones
    };
  }

  return resultado;
}

function primerClienteUnico(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return null;
  }

  // Recorrido 1: contar cuántas veces aparece cada cliente en todo el historial
  const frecuenciaClientes = new Map();

  for (const venta of ventas) {
    const cliente = venta?.cliente ?? venta?.clienteId;
    if (cliente === undefined || cliente === null || cliente === "") {
      continue;
    }

    frecuenciaClientes.set(cliente, (frecuenciaClientes.get(cliente) ?? 0) + 1);
  }

  // Recorrido 2: respetar el orden de las ventas y devolver el primero con frecuencia 1
  for (const venta of ventas) {
    const cliente = venta?.cliente ?? venta?.clienteId;
    if (cliente === undefined || cliente === null || cliente === "") {
      continue;
    }

    if (frecuenciaClientes.get(cliente) === 1) {
      return cliente;
    }
  }

  return null;
}

function mejorSemanaBruta(dias, k) {
  if (!Array.isArray(dias) || typeof k !== "number" || k <= 0 || dias.length < k) {
    return null;
  }

  let mejorSuma = -Infinity;
  let mejorInicio = 0;

  // Cada posible día inicial de un bloque de longitud k
  for (let i = 0; i <= dias.length - k; i++) {
    let sumaActual = 0;

    // Suma los k días consecutivos desde cero
    for (let j = 0; j < k; j++) {
      sumaActual += dias[i + j];
    }

    if (sumaActual > mejorSuma) {
      mejorSuma = sumaActual;
      mejorInicio = i;
    }
  }

  return {
    inicio: mejorInicio,
    fin: mejorInicio + k - 1,
    total: mejorSuma,
    dias: dias.slice(mejorInicio, mejorInicio + k)
  };
}

function mejorSemana(dias, k) {
  if (!Array.isArray(dias) || typeof k !== "number" || k <= 0 || dias.length < k) {
    return null;
  }

  // 1. Calcular la suma de la primera ventana de tamaño k (índices 0 a k - 1)
  let sumaActual = 0;
  for (let i = 0; i < k; i++) {
    sumaActual += dias[i];
  }

  let totalMaximo = sumaActual;
  let inicioMejorSemana = 0;

  // 2. Deslizar la ventana: sumar el día que entra (i) y restar el que sale (i - k)
  for (let i = k; i < dias.length; i++) {
    const diaQueEntra = dias[i];
    const diaQueSale = dias[i - k];

    sumaActual = sumaActual + diaQueEntra - diaQueSale;

    if (sumaActual > totalMaximo) {
      totalMaximo = sumaActual;
      inicioMejorSemana = i - k + 1;
    }
  }

  return {
    totalMaximo,
    inicio: inicioMejorSemana
  };
}

function parMasCercano(precios, presupuesto) {
  if (!Array.isArray(precios) || precios.length < 2 || typeof presupuesto !== "number") {
    return null;
  }

  // Asegura orden ascendente sin mutar el arreglo original
  const ordenados = [...precios]
    .filter((p) => typeof p === "number" && !Number.isNaN(p))
    .sort((a, b) => a - b);

  if (ordenados.length < 2) {
    return null;
  }

  let izq = 0;
  let der = ordenados.length - 1;
  let mejorSuma = -Infinity;
  let mejorPar = null;

  while (izq < der) {
    const suma = ordenados[izq] + ordenados[der];

    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izq], ordenados[der]];
      }
      // La suma no supera el presupuesto: probamos aumentar la suma moviendo izq a la derecha
      izq++;
    } else {
      // La suma excede el presupuesto: necesitamos reducirla moviendo der a la izquierda
      der--;
    }
  }

  return mejorPar;
}

function comboMasCercanoAlPresupuesto(catalogo, presupuesto) {
  if (!Array.isArray(catalogo) || catalogo.length < 2) {
    return null;
  }

  const precios = catalogo.map((item) => item.precio);
  const parPrecios = parMasCercano(precios, presupuesto);

  if (!parPrecios) {
    return null;
  }

  const [p1, p2] = parPrecios;
  const usados = new Set();

  const producto1 = catalogo.find((item, idx) => {
    if (item.precio === p1 && !usados.has(idx)) {
      usados.add(idx);
      return true;
    }
    return false;
  });

  const producto2 = catalogo.find((item, idx) => {
    if (item.precio === p2 && !usados.has(idx)) {
      usados.add(idx);
      return true;
    }
    return false;
  });

  return producto1 && producto2 ? [producto1, producto2] : null;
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
    clientesRecurrentesSet,
    comprasPorCliente,
    recurrentesDesdeMap,
    clientesRecurrentesMap,
    clientesRecurrentes,
    generarVentas,
    comboRegalo,
    comboRegaloOptimizado,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    comboMasCercanoAlPresupuesto
};