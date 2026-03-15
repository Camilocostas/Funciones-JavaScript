const prompt = require("prompt-sync")({ sigint: true });

//Are de un hexagono
const lado = parseFloat(prompt("ingrese el valor del lado: "))


function areaHexagono(lado){
    return (3 * Math.sqrt(3)/2) * lado * lado;
}
console.log("El área del hexágono es: " + areaHexagono(lado));