const prompt = require("prompt-sync")({ sigint: true });

// Área de figuras geométricas
function areaCirculo(radio) {
    return Math.PI * radio * radio;
}

function areaCuadrado(lado) {
        return lado * lado;
}

function areaRectangulo(base,altura){
    return base * altura;
}

function areaTriangulo(base, altura) {
    return base * altura / 2;
}

console.log("1.circulo: ");
console.log("2.cuadrado: ");
console.log("3.rectángulo: ");
console.log("4.triángulo: ");

let figura = parseInt(prompt("introduzca la figura: "));
// continúa tú con rectángulo y triángulo
    switch (figura) {
    case 1:
        let radio = parseFloat(prompt("ingrese el radio: "));
        console.log("el areas del circulo es: ", areaCirculo(radio));
        break;
    case 2:
        let lado = parseFloat(prompt("ingrese el lado: "));
        console.log("el area del cuadrado es: ", areaCuadrado(lado));
        break;
    case 3:
        let baseR = parseFloat(prompt("ingrese la base: "));
        let alturaR = parseFloat(prompt("ingrese la altura: "));
        console.log("el area del rectángulo es: ", areaRectangulo(baseR, alturaR));
        break;
    case 4:
        let baseT = parseFloat(prompt("ingrese la base: "));
        let alturaT = parseFloat(prompt("ingrese la altura: "));
        console.log("el area del triángulo es: ", areaTriangulo(baseT, alturaT));
        break;
    default:
        console.log("Opción incorrecta");
    }

