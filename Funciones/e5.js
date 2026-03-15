const prompt = require("prompt-sync")({ sigint: true });

// Calculo de numero en un intervalo

let minimo = parseInt(prompt("Ingrese el valor mínimo del intervalo: "));
let maximo = parseInt(prompt("Ingrese el valor máximo del intervalo: "));
let x = parseInt(prompt("Ingrese el número a evaluar: "));

function evaluarIntervalo(minimo, maximo, x) {
    if (x >= minimo && x <= maximo) {
        return "El número está dentro del intervalo.";
    } else {
        return "El número está fuera del intervalo.";
    }
}

let resultado = evaluarIntervalo(minimo, maximo, x);
console.log(resultado); 
