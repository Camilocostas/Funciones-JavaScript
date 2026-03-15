const prompt = require("prompt-sync")({ sigint: true });

// Mayor, Menor, Suma y Nedia
function calcularMedia(n1,n2,n3,n4,n5){
    return(n1+n2+n3+n4+n5)/5;
}
let n1 = parseFloat(prompt("ingrese el primer numero  1: "));
let n2 = parseFloat(prompt("ingrese el segundo numero 2: "));
let n3 = parseFloat(prompt("ingrese el tercer numero  3: "));
let n4 = parseFloat(prompt("ingrese el cuarto numero  4: "));
let n5 = parseFloat(prompt("ingrese el quinto numero  5: "));

let mayor = Math.max(n1,n2,n3,n4,n5);
let menor = Math.min(n1,n2,n3,n4,n5);
let suma = n1+n2+n3+n4+n5;
let media = calcularMedia(n1,n2,n3,n4,n5);

console.log("el numero mayor es: ", mayor);
console.log("el numero menor es: ", menor);
console.log("la suma es: ", suma);
console.log("la media es: ", media);