//Ejercicio 2:
//Define dos constantes, RANGO_MINIMO y RANGO_MAXIMO, con
//valores numéricos de tu elección. Pide al usuario que ingrese un
//número y verifica si está dentro del rango definido por las constantes.

const prompt = require ("prompt-sync")( );

const RANGO_MINIMO = -5;

const RANGO_MAXIMO = 30;

const num_user = parseInt(prompt("Ingrese un número "));

if (num_user >RANGO_MINIMO && num_user <RANGO_MAXIMO){
    console.log("El número ingresado se encuentre dentro del rango");
}else{
    console.log("El número ingresado está fuera del rango");
}