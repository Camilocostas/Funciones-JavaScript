
const prompt = require("prompt-sync")({ sigint: true });

// Descuento de un articulo
let valor = parseFloat(prompt("ingrese el valor del articulo: "))

function descuentoArticulo(valor){
    if (valor > 150000){
        return valor * 0.05;
    }else {
        return 0;
    }
}
let descuento = descuentoArticulo(valor);

if (descuento > 0){
    console.log("El descuento del articulo es: " + descuento);
} else {
    console.log("no se aplica descuento");
}
