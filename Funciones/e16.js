const prompt = require("prompt-sync")({ sigint: true });

// positivo o negativo
function positivoNegativo(numero){
    return numero > 0 ? "P" : "N";
}
let numero = parseFloat(prompt("Ingrese un número: "));
console.log(`El número ${numero} es: ${positivoNegativo(numero)}`);


