// Importamos las funciones de manejo de saldo desde el módulo correspondiente
import { depositar, retirarDinero, mostrarSaldo } from "./modulos/depositar_retirar_saldo.js"; // Importa las funciones que permiten operar con el saldo

// Inicializamos la variable saldo en 0
let saldo = 0; // Define el saldo inicial del usuario como cero

// Inicializamos la variable operacion como cadena vacia
let operacion = ""; // Guarda la opción que el usuario va seleccionando en el menú

// Usamos un ciclo while que se repite hasta que el usuario seleccione la opcion '4' (salir)
while (operacion !== '4') { // Mantiene el menú activo mientras la opción no sea salir

    // Mostramos el menu de opciones y guardamos la seleccion del usuario
    operacion = prompt("Seleccione una operacion: \n1. Depositar dinero \n2. Retirar dinero \n3. Consultar saldo \n4. Salir"); // Muestra el menú y asigna la respuesta a la variable operacion

    // Usamos switch para ejecutar la accion segun la opcion seleccionada
    switch (operacion) { // Evalúa el valor de operacion para decidir qué bloque ejecutar

        // Opcion 1: Depositar dinero
        case '1': // Si el usuario elige 1, se procesa un depósito
            // Llamamos la funcion depositar y actualizamos el saldo
            saldo = depositar(saldo); // Pasa el saldo actual a la función depositar y actualiza el saldo con lo que retorne
            break; // Termina este caso y regresa al ciclo

        // Opcion 2: Retirar dinero
        case '2': // Si el usuario elige 2, se procesa un retiro
            // Llamamos la funcion retirarDinero y actualizamos el saldo
            saldo = retirarDinero(saldo); // Pasa el saldo actual a la función retirarDinero y actualiza el saldo con lo que retorne
            break; // Termina este caso y regresa al ciclo

        // Opcion 3: Consultar saldo
        case '3': // Si el usuario elige 3, consulta el saldo
            // Llamamos la funcion mostrarSaldo para ver el saldo actual
            mostrarSaldo(saldo); // Llama a la función que muestra el saldo actual al usuario
            break; // Termina este caso y regresa al ciclo

        // Opcion 4: Salir del sistema
        case '4': // Si el usuario elige 4, sale del sistema
            // Mostramos mensaje de despedida
            alert("Gracias por usar el sistema."); // Muestra un mensaje de despedida al usuario
            break; // Termina este caso y luego el while se detendrá por la condición

        // Cualquier otra opcion no valida
        default: // Cualquier valor diferente de 1, 2, 3 o 4
            alert("Operacion no valida."); // Muestra un mensaje indicando que la opción no es válida
    }
}
