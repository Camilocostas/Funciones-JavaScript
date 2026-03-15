const prompt = require("prompt-sync")({ sigint: true });

// Funcion que indique la situacion academica de un estudiante

let n1 = parseFloat (prompt("ingrese la nota 1: "));
let n2 = parseFloat (prompt("ingrese la nota 2: "));
let n3 = parseFloat (prompt("ingrese la nota 3: "));
let n4 = parseFloat (prompt("ingrese la nota 4: "));
let n5 = parseFloat (prompt("ingrese la nota 5: "));

function SituacionAcademica (n1, n2, n3, n4, n5){
    return (n1 + n2 + n3 + n4 + n5) / 5;
}

function PeriodoFinal (nota){
    if (nota > 3.5){
        return "Estudiante aprobado";
    }else {
        return "Estudiante reprobado";
    }
}
let promedio = SituacionAcademica(n1, n2, n3, n4, n5);
let resultado = PeriodoFinal(promedio);
console.log(resultado);