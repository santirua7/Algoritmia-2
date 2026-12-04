const { ventas } = require('./datos');

function catalogoProductos(listaVentas){    
    const mapa = new Map();
    for (const item of listaVentas){
        if (!item || !item.producto) continue;
        const clave = item.producto.trim().toLowerCase();
        /*Un truco para leerlo sin enredarme
        
        En vez de decir "si no tiene", cámbialo mentalmente a: "si aún no lo he registrado...":
        
        registralo

        */
        if (!mapa.has(clave)) { // "Preguntarme. Si aún no he registrado esta clave?"
            mapa.set(clave, {   // "...regístrala."
                producto: item.producto.trim(),
                precio: item.precio
            });
        }
    }

    return[...mapa.values()]; //Despliega elementos de algo iterable
}

function extraerUnicos(listaVentas, campo){
    const limpios = listaVentas
    .map((item) => item?.[campo])
    .filter((valor) => typeof valor == "string" && valor.trim() !== "")
    .map((valor) => valor.trim());

    return [...new Set(limpios)]; //operador spread [...], para convertir el set en 
    // un arreglo
}

const Cat_Productos = catalogoProductos(ventas);
const CIUDADES = extraerUnicos(ventas, "ciudad");
const FECHAS = extraerUnicos(ventas, "fecha");

function Aleatorio(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min; /* Math.floor() redondea hacia abajo 
    al entero mas cercano, quitando la parte decimal
    */
}

function generarVentas(n){
    if(!Number.isFinite(n) || n<= 0){
        return [];
    }

    const totalRegistros = Math.floor(n);
    const maxClientes = Math.max(1, Math.floor(totalRegistros / 3));
    const resultado = [];
    /*Con 2 ventas: 2 / 3 = 0.66, Math.floor lo redondearia a 0. Math.max(1, 0) lo sube a 1, para 
    que haya al menos 1 cliente y no quede en 0. 
    */
    
    for (let i=0; i < totalRegistros; i++){
        const productoElegido = Cat_Productos[Aleatorio(0, Cat_Productos.length - 1)];
        const CiudadElegida = CIUDADES[Aleatorio(0, CIUDADES.length - 1)];
        const fechaElegida = FECHAS[Aleatorio(0, FECHAS.length - 1)];
        const cantidad = Aleatorio(1, 5);
        const numeroCliente = Aleatorio(1, maxClientes);

        resultado.push({    //.push(...): metodo de arreglos de js para agregar elementos al final del arreglo.
            id: i+1,
            fecha: fechaElegida,
            cliente: `C${numeroCliente}`,  //template literal
            producto: productoElegido.producto,
            ciudad: CiudadElegida,
            cantidad,
            precio: productoElegido.precio
        });

    }

    return resultado;
}



module.exports = {generarVentas};

