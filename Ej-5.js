//Ejercicio 5:
//Escribe un programa que pida al usuario que ingrese tres números y
//determine cuál es el mayor de los tres.

const prompt = require ("prompt-sync")( );

const num1 = parseFloat(prompt("Por favor, ingrese un número "));
const num2 = parseFloat(prompt("Ahora ingrese otro número "));
const num3 = parseFloat(prompt("Por último, ingrese otro número :) "));

if (num1 > num2 && num1 > num3){
    console.log("El número", num1, "es el mayor");
}else if (num2 > num1 && num2 > num3){
    console.log("El número", num2, "es el mayor");
}else if (num3 > num1 && num3 >1){
    console.log("El número", num3, "es el mayor");
}else if(num1 === num2 & num1 > num3){
    console.log("El número", num1, "y el ", num2, "son iguales");
}else if(num1 === num3 & num1 > num2){
    console.log("El número", num1, "y el ", num3, "son iguales");
}else if(num2 === num3 && num2 > num1){
    console.log("El número", num2, "y el ", num3, "son iguales");
}else{
    console.log("El número", num1, ", el ", num2, "y el ", num3, "son iguales");
}