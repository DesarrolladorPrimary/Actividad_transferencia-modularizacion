// Funcion que permite al usuario depositar dinero en su saldo
export function depositar(saldo) { // Exporta una funcion que recibe el saldo actual
    // Pedimos al usuario la cantidad a depositar y la convertimos a decimal
    let deposito = parseFloat(prompt("Ingrese la cantidad a depositar:")); // Solicita al usuario el monto a depositar y lo convierte a numero decimal

    // Verificamos que el valor ingresado sea un numero valido y mayor que cero
    if (!isNaN(deposito) && deposito > 0) { // Comprueba que el valor no sea NaN y que sea positivo
        // Sumamos el deposito al saldo actual
        saldo += deposito; // Incrementa el saldo sumando el deposito

        // Mostramos mensaje de exito con el nuevo saldo
        alert(`Deposito exitoso. Saldo actual: ${saldo}`); // Muestra un mensaje confirmando el deposito y el nuevo saldo

        // Retornamos el nuevo saldo
        return saldo; // Devuelve el saldo actualizado para usarlo fuera de la funcion
    } else { // Si el valor ingresado no es valido
        // Si el valor no es valido, mostramos mensaje de error
        alert("Cantidad invalida."); // Informa al usuario que el monto ingresado no es correcto
    }
}

// Funcion que permite al usuario retirar dinero del saldo
export function retirarDinero(saldo) { // Exporta una funcion que recibe el saldo actual
    // Pedimos al usuario la cantidad a retirar y la convertimos a decimal
    let retiro = parseFloat(prompt("Ingrese la cantidad a retirar:")); // Solicita al usuario el monto a retirar y lo convierte a numero decimal

    // Verificamos que el valor sea valido, mayor que cero y no supere el saldo disponible
    if (!isNaN(retiro) && retiro > 0 && retiro <= saldo) { // Verifica que el retiro sea un numero positivo y no exceda el saldo
        // Restamos el retiro al saldo actual
        saldo -= retiro; // Disminuye el saldo restando la cantidad retirada

        // Mostramos mensaje de exito con el nuevo saldo
        alert(`Retiro exitoso. Saldo actual: ${saldo}`); // Muestra un mensaje confirmando el retiro y el nuevo saldo

        // Retornamos el nuevo saldo
        return saldo; // Devuelve el saldo actualizado para usarlo fuera de la funcion
    } else { // Si el valor es invalido o no hay saldo suficiente
        // Si el valor no es valido o no hay suficiente saldo, mostramos mensaje de error
        alert("Cantidad invalida o saldo insuficiente."); // Informa que el retiro no se puede realizar
    }
}

// Funcion que muestra el saldo actual al usuario
export function mostrarSaldo(saldo) { // Exporta una funcion que recibe el saldo actual
    // Mostramos el saldo con un mensaje
    alert(`Saldo actual: ${saldo}`); // Muestra al usuario el saldo disponible
}
