// Importamos las funciones par_impar, positivo_negativo y es_primo desde el archivo par_impar_postivo_negativo_primo.js ubicado en la carpeta modulos
import { par_impar, positivo_negativo, es_primo } from "./modulos/par_impar_postivo_negativo_primo.js"; // Importa las funciones que analizan el número desde el módulo

// Pedimos al usuario que digite un numero y lo convertimos a tipo numerico con Number()
let num = Number(prompt("Digite su numero:")); // Solicita un número al usuario, lo convierte a tipo Number y lo guarda en num

// Mostramos en consola si el numero es par o impar
console.log(par_impar(num)); // Llama a par_impar con el número y muestra en consola si es par o impar

// Mostramos en consola si el numero es positivo, negativo o cero
console.log(positivo_negativo(num)); // Llama a positivo_negativo con el número y muestra en consola si es positivo o negativo

// Mostramos en consola si el numero es primo o no
console.log(es_primo(num)); // Llama a es_primo con el número y muestra en consola si es primo o no
