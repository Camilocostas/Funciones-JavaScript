const prompt = require("prompt-sync")({ sigint: true });

// MCD de cuatro numeros
let num1 = parseInt(prompt("ingrese el primer numero:"))
let num2 = parseInt(prompt("ingrese el segundo numero:"))
let num3 = parseInt(prompt("ingrese el tercer numero:"))
let num4 = parseInt(prompt("ingrese el cuarto numero:"))

function mcd(a,b) {
    while (b !== 0) {
        let temp = b
        b = a % b;
        a = temp;
    }
    return a;
}

function mcdCuatroNumeros(num1, num2, num3, num4) {
    let resultado = mcd(num1, num2);
    resultado = mcd(resultado, num3);
    resultado = mcd (resultado, num4);
    return resultado;
}  

console.log("el MCD es: ", mcdCuatroNumeros(num1, num2, num3, num4));

