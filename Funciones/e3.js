const prompt = require("prompt-sync")({ sigint: true });

//numeros primos entre 0 y 20
let numero = parseInt(prompt("ingrese un numero entre 0 y 20: "));

function esPrimo(numero){
    let primos = [ 2, 3, 5, 7, 11, 13, 17, 19];
    if (primos.includes(numero)){
        return true;
    }else{
        return false;
    }
}

let resultado = esPrimo(numero);

//condicion para imprimir el resultado
if (numero >= 0 && numero <= 20){
    if (esPrimo(numero)){
    console.log("El numero " + numero + " es primo");
}else {
    console.log("El numero " + numero + " no es primo");
}
} else {
    console.log ("numero incorrecto.");
}


