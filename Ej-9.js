//Ejercicio 9:
//Define una constante PI con el valor de pi (3.14159). Pide al usuario
//que ingrese el radio de un círculo y calcula su área y perímetro
//utilizando la constante PI.

const prompt = require ("prompt-sync")();

const pi = 3.1416;

const radio = parseFloat(prompt("Ingrese el radio de un círculo "));

//formula de area 
const area_circulo = pi*(radio*radio);

//fórmula perímetro de un círculo 
const perímetro_circulo = 2 * pi* radio;
console.log("Un círculo con radio de  ", radio,"tiene un área de ", area_circulo," y un perímetro de ", perímetro_circulo);

