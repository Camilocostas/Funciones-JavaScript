const prompt = require("prompt-sync")({ sigint: true });

// MCD y MCM de dos números

function mcd(a, b) {
    if (b === 0) {
        return a;
    }
    return mcd(b, a % b);

}

function mcm(a, b) {
    return (a * b) / mcd(a, b);
}   
let num1 = parseInt(prompt("Ingrese el primer número: "));
let num2 = parseInt(prompt("Ingrese el segundo número: "));
console.log(`El MCD de ${num1} y ${num2} es: ${mcd(num1, num2)}`);
console.log(`El MCM de ${num1} y ${num2} es: ${mcm(num1, num2)}`);