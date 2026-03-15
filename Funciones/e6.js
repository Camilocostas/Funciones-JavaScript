const prompt = require("prompt-sync")({ sigint: true });

// calcular la media de tres números

let num1 = parseFloat(prompt("Ingrese el primer número: "));
let num2 = parseFloat(prompt("Ingrese el segundo número: "));
let num3 = parseFloat(prompt("Ingrese el tercer número: "));

function calcularMedia(num1, num2, num3){
    let media = (num1 + num2 + num3) /3;
    return media;
}
console.log("la media es: " + calcularMedia(num1, num2, num3));