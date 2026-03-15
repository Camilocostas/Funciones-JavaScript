const prompt = require("prompt-sync")({ sigint: true });

// true o false si un numero divide al otro

function trueFalse(num1, num2){
    return num1 % num2 === 0;
}

let num1 = parseFloat(prompt("Ingrese el primer número: "));
let num2 = parseFloat(prompt("Ingrese el segundo número: "));
console.log(`¿El número ${num1} divide al número ${num2}? ${trueFalse(num1, num2)}`);