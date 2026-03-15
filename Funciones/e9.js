const prompt = require("prompt-sync")({ sigint: true });
//Calcular x elevado a n
let x = parseFloat(prompt("ingrese el primer valor: "));
let n = parseInt(prompt("ingrese el segundo valor: "));


function potencia(x,n) {
    return Math.pow(x, n);
}

console.log(x, "elevado a", n, "es: ", potencia(x,n));
