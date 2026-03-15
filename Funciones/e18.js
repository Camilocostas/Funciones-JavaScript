const prompt = require("prompt-sync")({ sigint: true });

// Conversión de Celsius a Fahrenheit
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
let celsius = parseFloat(prompt("Ingrese la temperatura en grados Celsius: "));
let fahrenheit = celsiusToFahrenheit(celsius);
console.log(`${celsius} grados Celsius son equivalentes a ${fahrenheit} grados Fahrenheit.`);



