//Ejercicio 8:
//Pide al usuario que ingrese las longitudes de los tres lados de un
//triángulo. Determina y muestra si el triángulo es equilátero, isósceles o
//escaleno. (Investiga sobre los triángulos para determinar la formula)

const prompt = require("prompt-sync")();

const lado1= parseInt(prompt("Ingrese una longitud de un triángulo "));

const lado2= parseInt(prompt("Ahora otra "));

const lado3= parseInt(prompt("Y otra más "));

if (lado1 + lado2 <= lado3 || lado1 + lado3 <= lado2 || lado2 + lado3 <= lado1) {
    console.log("Los valores ingresados no forman un triángulo válido.");
} else if (lado1 === lado2 && lado1 === lado3) {
    console.log("El triángulo es equilátero");
} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
    console.log("El triángulo es isósceles");
} else {
    console.log("El triángulo es escaleno");
}