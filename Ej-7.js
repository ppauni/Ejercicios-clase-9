//Ejercicio 7:
//Pide al usuario que ingrese su peso en kilogramos y conviértelo a
//libras. Muestra el resultado con un mensaje. (Averigua como pasar de
//kg a libras, Pista: 2.20462)

const prompt = require ("prompt-sync")();

const peso_user = parseFloat(prompt("Ingrese su peso en kilogramos "));

const libras = 2.2046;

const peso_convertido = peso_user * libras;

console.log("El peso ingresado equivalen a ", peso_convertido.toFixed(2),"libras.");