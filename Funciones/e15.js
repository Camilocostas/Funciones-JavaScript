const prompt = require("prompt-sync")({ sigint: true });

//  Numero de días de un mes y año dados
function esBisiesto(anio) {
    return (anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0);
}

function diaMes(mes, anio) {
    switch (mes) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            return 31;
        case 4: case 6: case 9: case 11:
            return 30;
        case 2:
            return esBisiesto(anio) ? 29 : 28;
        default:
            return "Mes no válido";
    }   
}
let mes = parseInt(prompt("Ingrese el número del mes (1-12): "));
let anio = parseInt(prompt("Ingrese el año: "));
console.log(`El mes ${mes} del año ${anio} tiene: ${diaMes(mes, anio)} días`);


