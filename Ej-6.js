//Ejercicio 6:
//Pide al usuario que ingrese su edad y verifica si es mayor o menor de
//edad. Muestra un mensaje personalizado según el caso.

const prompt = require ("prompt-sync") ();

const edad_user = parseFloat(prompt("Ingrese su edad "));

if (edad_user === 18){
    console.log("Sos mayor de edad! Ya podes ir a bailar");
}else if (edad_user < 18 && edad_user > 14){
    console.log("Te falta para ser mayor, podes ir a la matinee");
}else if(edad_user > 18){
    console.log("Tas grandecitx");
}else{
    console.log("Tas chiquitx");
}
