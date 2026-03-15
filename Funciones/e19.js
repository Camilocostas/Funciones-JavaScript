const prompt = require("prompt-sync")({ sigint: true });

// ¿Es un número primo?
function esPrimo(numero) {
    if (numero <= 1) return false;
    for (let i = 2; i <= numero / 2; i++) {
        if (numero % i === 0) {
            return false;
        }
    }
    return true;
}
let numero = parseInt(prompt("Ingrese un número: "));
if (esPrimo(numero)) {
    console.log(`El número ${numero} es primo.`);
} else {
    console.log(`El número ${numero} no es primo.`);
}




