//Ejercicio 10:
//Pide al usuario que ingrese un número del 1 al 7 y muestra el día de la
//semana correspondiente. Si el número no está dentro de ese rango,
//muestra un mensaje de error.

const prompt = require("prompt-sync")();

const num_user = parseInt(prompt("Ingrese un número del 1 al 7 "));

if (num_user == 1){
    console.log("Es lunes");
}else if (num_user == 2){
    console.log("Es martes");
}else if (num_user == 3){
    console.log("Es miércoles");
}else if (num_user == 4){
    console.log("Es jueves");
}else if (num_user == 5){
    console.log("Es viernes");
}else if (num_user == 6){
    console.log("Es sábado");
}else if (num_user == 7){
    console.log("Es domingo");
}else{
    console.log("El número ingresado no está entre 1 y 7 u.u");
}