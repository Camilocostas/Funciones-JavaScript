const prompt = require("prompt-sync")({ sigint: true });

//función que encuentre el mayor de dos números enteros.

let n1 = parseInt(prompt("ingrese el primer numero: "));
let n2 = parseInt(prompt("ingrese el segundo numero: "));

function mayorNumero(n1,n2){
    if (n1>n2){
        return n1;
    }else if (n2>n1){
        return n2;
    }else{
        return "los numeros son iguales";
    }
}

let (resultado = mayorNumero(n1, n2));
if (resultado === "los numeros son iguales") {
    console.log(resultado);
} else {
    console.log("el numero mayor es: ", resultado);
}


