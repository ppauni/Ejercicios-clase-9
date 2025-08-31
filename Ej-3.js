//Ejercicio 3:
//Declara dos variables booleanas condicion1 y condicion2. Pide al
//usuario que ingrese dos valores booleanos (true o false) y muestra el
//resultado de diversas combinaciones lógicas.

const prompt = require ("prompt-sync")( );

const user_boolean1 = prompt("Ingrese un valor booleano (true/false) ");
const user_boolean2 = prompt("Ingrese otro valor booleano (true/false) ");

const boolean1 = (user_boolean1.toLowerCase() === "true");
const boolean2 = (user_boolean2.toLowerCase() === "true");


console.log("La evaluación de AND entre", boolean1," y", boolean2, "es", boolean1 && boolean2);
console.log("La evaluación de OR entre", boolean1," y", boolean2, "es", boolean1 || boolean2);
console.log("La evaluación de NOT de", boolean1," es", !boolean1);
console.log("La evaluación de NOT de", boolean2," es", !boolean2);
