const prompt = require("prompt-sync")({ sigint: true });

// Valor absoluto de un número
let n = parseFloat(prompt("Ingrese un número: "));

function valorAbsoluto(x) {
    return Math.abs(x);
}

console.log(`El valor absoluto de ${n} es: ${valorAbsoluto(n)}`);
