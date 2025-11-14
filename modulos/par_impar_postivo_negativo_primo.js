// Funcion que determina si un numero es par o impar
export function par_impar(num) { // Exporta una funcion que recibe un numero
    // Si el residuo de dividir entre 2 es cero, es par
    if (num % 2 == 0) { // Verifica si el numero es divisible entre 2 sin residuo
        return "Par"; // Devuelve la cadena "Par" cuando el numero es par
    } else { // Si la condicion anterior no se cumple
        // Si no, es impar
        return "Impar"; // Devuelve la cadena "Impar" cuando el numero no es par
    }
}

// Funcion que determina si un numero es positivo o negativo
export function positivo_negativo(num) { // Exporta una funcion que recibe un numero
    // Si el numero es mayor que cero, es positivo
    if (num > 0) { // Comprueba si el numero es mayor a cero
        return "Positivo"; // Devuelve "Positivo" para numeros mayores que cero
    } else { // En cualquier otro caso
        // Si no, es negativo (incluye cero como negativo en este caso)
        return "Negativo"; // Devuelve "Negativo" para numeros menores o iguales a cero
    }
}

// Funcion que verifica si un numero es primo
export function es_primo(n) { // Exporta una funcion que recibe un numero entero
    // Los numeros menores o iguales a 1 no son primos
    if (n <= 1) return "No es primo"; // Si n es menor o igual a 1 devuelve directamente que no es primo

    // Recorremos desde 2 hasta n-1 para buscar divisores
    for (let i = 2; i < n; i++) { // Itera desde 2 hasta n-1 para comprobar divisores
        // Si encontramos un divisor exacto, no es primo
        if (n % i === 0) { // Si el residuo de dividir n entre i es cero
            return "No es primo"; // Devuelve que no es primo porque tiene un divisor diferente de 1 y de si mismo
        }
    }

    // Si no se encontraron divisores, el numero es primo
    return "Es primo"; // Devuelve que el numero es primo al no haberse encontrado divisores
}
