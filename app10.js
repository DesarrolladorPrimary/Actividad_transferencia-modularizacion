// Importamos las funciones suma, resta, multiplicacion, division, potencia y raizCuadrada desde el archivo Calculadora.js ubicado en la carpeta modulos
import { suma, resta, multiplicacion, division, potencia, raizCuadrada } from "./modulos/Calculadora.js"; // Importa las funciones matemáticas desde el módulo Calculadora

// Inicializamos la variable continuar en true para controlar el ciclo
let continuar = true; // Indica si el menú de la calculadora debe seguir ejecutándose

// Usamos un ciclo while que se repite mientras continuar sea true
while (continuar) { // Repite el bloque interno mientras continuar sea true

    // Mostramos el menu de opciones y convertimos la seleccion del usuario a numero
    let option = Number(prompt(`Digite la opcion de la operacion que deseas realizar: 
        1. Suma.
        2. Resta.
        3. Multiplicacion.
        4. Division.
        5. Potenciacion.
        6. Raiz Cuadrada.
        0. Salir.`)); // Muestra el menú de operaciones, convierte la respuesta a número y la guarda en option

    // Si el usuario elige 0, se termina el ciclo
    if (option === 0) { // Verifica si el usuario eligió la opción de salir
        console.log("�Hasta luego!"); // Muestra un mensaje de despedida en la consola
        continuar = false; // Cambia la variable continuar a false para salir del ciclo

    // Si elige una opcion valida entre 1 y 6
    } else if (option >= 1 && option <= 6) { // Comprueba que la opción esté en el rango de operaciones válidas
        let resultado; // Variable donde se almacenará el resultado de la operación
        let num1, num2; // Variables para los números que el usuario ingresará

        // Si la opcion es 6 (raiz cuadrada), solo se necesita un numero
        if (option === 6) { // Verifica si la operación seleccionada es raíz cuadrada
            num1 = Number(prompt("Ingresa el numero para calcular la raiz cuadrada:")); // Pide un número y lo convierte a tipo Number

            // ?? CORRECCION: aqui deberia ser resultado = raizCuadrada(num1);
            resultado = raizCuadrada(num1); // Calcula la raíz cuadrada del número y guarda el resultado

        } else { // Para las demás operaciones (suma, resta, multiplicación, división, potencia)
            // Para las demas operaciones se piden dos numeros
            num1 = Number(prompt("Ingresa el primer numero:")); // Pide el primer número y lo convierte a tipo Number
            num2 = Number(prompt("Ingresa el segundo numero:")); // Pide el segundo número y lo convierte a tipo Number

            // Usamos switch para ejecutar la operacion correspondiente
            switch (option) { // Evalúa el valor de option para determinar qué operación realizar
                case 1: // Caso 1: suma
                    resultado = suma(num1, num2); // Llama a la función suma con los dos números
                    break; // Sale de este caso del switch
                case 2: // Caso 2: resta
                    resultado = resta(num1, num2); // Llama a la función resta con los dos números
                    break; // Sale de este caso del switch
                case 3: // Caso 3: multiplicación
                    resultado = multiplicacion(num1, num2); // Llama a la función multiplicacion con los dos números
                    break; // Sale de este caso del switch
                case 4: // Caso 4: división
                    resultado = division(num1, num2); // Llama a la función division con los dos números
                    break; // Sale de este caso del switch
                case 5: // Caso 5: potenciación
                    resultado = potencia(num1, num2); // Llama a la función potencia con los dos números
                    break; // Sale de este caso del switch
            }
        }

        // Mostramos el resultado en consola
        console.log(`Resultado ${resultado}`); // Muestra en la consola el texto "Resultado" seguido del valor calculado

    } else { // Si la opción no es 0 ni está entre 1 y 6
        // Si la opcion no es valida, mostramos un mensaje de error
        console.log("Opcion invalida. Intenta de nuevo."); // Indica que la opción digitada no es válida
    }
}
