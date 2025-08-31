// Ejercicio 1:
//Declara dos variables numéricas numero1 y numero2. Pide al usuario
//que ingrese dos números y muestra cuál es mayor o si son iguales.

const prompt = require ("prompt-sync")( );

const numero1 = parseInt(prompt("Ingrese un número "));

const numero2 = parseInt(prompt("Ingrese otro número "));

if (numero1 > numero2){
    console.log("De los números ingresados,", numero1, "es el mayor");
}else if(numero1 < numero2){
    console.log("De los números ingresados,", numero2, "es el mayor");
}else{
    console.log("De los números ingresados, ambos son iguales");
}