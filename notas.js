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



