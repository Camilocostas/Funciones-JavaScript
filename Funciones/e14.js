const prompt = require("prompt-sync")({ sigint: true });

// Dia de la semana por letra inicial

function diaSemana(letra){
    switch(letra.toUpperCase()){
        case "L":
        return "Lunes";
        case "M":
            return "Martes";
        case "X":
            return "Miércoles";
        case "J":
            return "Jueves";
        case "V":
            return "Viernes";
        case "S":
            return "Sábado";
        case "D":
            return "Domingo";
        default:
            return "Letra no válida";
    }
}

let letra = prompt("Ingrese la letra inicial del día de la semana: ");
console.log("El día de la semana es: ", diaSemana(letra));
