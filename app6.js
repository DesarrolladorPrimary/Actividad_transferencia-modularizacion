// Importamos desde el módulo CalculoPromedio las funciones que vamos a usar en este archivo
import { calcularPromedio, esNumeroValido, estadoAprobacion, mensajeFinalAcademico } from "./modulos/CalculoPromedio.js"; // Importa las funciones necesarias desde el módulo externo

// Pedimos al usuario que ingrese el nombre del estudiante
const nombre = prompt("Nombre del estudiante:"); // Muestra un cuadro de diálogo y guarda el nombre ingresado

// Pedimos la primera nota y la convertimos a decimal
const not1 = parseFloat(prompt("Nota 1:")); // Solicita la nota 1 como texto y la convierte a número decimal

// Pedimos la segunda nota y la convertimos a decimal
const not2 = parseFloat(prompt("Nota 2:")); // Solicita la nota 2 como texto y la convierte a número decimal

// Pedimos la tercera nota y la convertimos a decimal
const not3 = parseFloat(prompt("Nota 3:")); // Solicita la nota 3 como texto y la convierte a número decimal

// Validamos que el nombre no este vacio y que las tres notas sean numeros validos
if (nombre && esNumeroValido(not1) && esNumeroValido(not2) && esNumeroValido(not3)) { // Comprueba que el nombre exista y que cada nota pase la validación

    // Calculamos el promedio usando la funcion calcularPromedio
    const prom = calcularPromedio(not1, not2, not3); // Llama a calcularPromedio con las tres notas y guarda el resultado

    // Determinamos si el estudiante aprobo o reprobo segun el promedio
    const estado = estadoAprobacion(prom); // Evalúa si el promedio está aprobado o reprobado y guarda ese estado

    // Mostramos el mensaje final con el nombre, promedio y estado
    alert(mensajeFinalAcademico(nombre.trim(), prom, estado)); // Muestra un mensaje con el nombre sin espacios extras, el promedio y el estado

} else { // Si los datos no son válidos entra en este bloque
    // Si los datos no son validos, mostramos un mensaje de error
    alert("Datos invalidos. Intenta de nuevo."); // Informa al usuario que los datos ingresados no son correctos
}
