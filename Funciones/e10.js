const prompt = require("prompt-sync")({ sigint: true });

//Calculo de salario
let horasTrabajadas = parseFloat(prompt("Ingrese las horas trabajadas: "));
let salarioPorHora = parseFloat(prompt("Ingrese el salario por hora: "));

function calcularSalario(horas,salarioHora){
    if (horas <= 40){
        return horas * salarioHora;
    }else{
        let normal = 40 * salarioHora;
        let extra = (horas - 40) * salarioHora * 1.5;
        return normal + extra;
    }
}

let salarioTotal = calcularSalario(horasTrabajadas, salarioPorHora);
console.log("El salario total es: ", salarioTotal);