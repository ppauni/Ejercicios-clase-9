//Ejercicio 4:
//Declara una variable nombre y pide al usuario que ingrese su nombre.
//Verifica si el nombre ingresado es igual a tu nombre.

const prompt = require ("prompt-sync")( );
const user_name = prompt("Ingrese su nombre ");

const mi_nombre = "paula" ;

function isEqual(user_name, mi_nombre) {
  return user_name.toUpperCase() === mi_nombre.toUpperCase();
}
   

if (isEqual(user_name, mi_nombre)) {
  console.log("¡Nos llamamos igual! :)");
} else {
  console.log("Nos llamamos distinto :(");
}