

// Funci�n Expresada para Suma
export const suma = function(a, b) { // Exporta una funcion expresada que recibe dos numeros
    return a + b; // Devuelve la suma de a y b
}

// Funci�n Expresada para Resta
export const resta = function(a, b) { // Exporta una funcion expresada que recibe dos numeros
    return a - b; // Devuelve la resta de b a a
}

// Funci�n Declarada para Multiplicaci�n
export function multiplicacion(a, b) { // Exporta una funcion declarada que multiplica dos numeros
    return a * b; // Devuelve el producto de a por b
}

// Funci�n Declarada para Divisi�n
export function division(a, b) { // Exporta una funcion declarada que divide dos numeros
    if (b === 0) { // Verifica si el divisor es cero para evitar una division invalida
        return "Divisi�n por cero."; // Devuelve un mensaje indicando que no se puede dividir entre cero
    }
    return a / b; // Devuelve el resultado de dividir a entre b cuando b no es cero
}

// Funci�n flecha para potenciaci�n
export const potencia = (base, exponente) => { // Exporta una funcion flecha que eleva un numero a una potencia
    return Math.pow(base, exponente); // Usa Math.pow para calcular base elevada al exponente y devuelve el resultado
};

// Funci�n flecha para ra�z cuadrada
export const raizCuadrada = (numero) => { // Exporta una funcion flecha que calcula la raiz cuadrada
    if (numero < 0) { // Verifica si el numero es negativo
        return "No se puede calcular la ra�z de un n�mero negativo."; // Devuelve un mensaje si el numero es menor que cero
    }
    return Math.sqrt(numero); // Usa Math.sqrt para calcular y devolver la raiz cuadrada del numero
};
