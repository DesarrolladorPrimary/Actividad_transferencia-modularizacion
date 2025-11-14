// Funcion que calcula el promedio de tres numeros
export function calcularPromedio(n1, n2, n3) { // Exporta una funcion que recibe tres notas
    // Suma los tres valores y divide entre 3
    return (n1 + n2 + n3) / 3; // Calcula y devuelve el promedio aritmético de las tres notas
}

// Funcion que valida si el valor ingresado es un numero valido
export function esNumeroValido(n) { // Exporta una funcion que valida un numero
    // Verifica que el tipo sea "number" y que no sea NaN
    return typeof n === "number" && !Number.isNaN(n); // Retorna true si n es de tipo numero y no es NaN
}

// Funcion que determina si el promedio alcanza la linea de aprobacion
export function estadoAprobacion(promedio, linea = 70.0) { // Exporta una funcion que recibe el promedio y una linea minima de aprobacion
    // Si el promedio es mayor o igual a la linea, retorna "APROBO", si no, "REPROBO"
    return promedio >= linea ? "APROBO" : "REPROBO"; // Usa un operador ternario para decidir el texto de resultado
}

// Funcion que genera el mensaje final con nombre, promedio y estado
export function mensajeFinalAcademico(nombre, promedio, estado) { // Exporta una funcion que arma un mensaje de salida
    // Devuelve un texto con el nombre del estudiante, el promedio con dos decimales y el resultado
    return `Estudiante: ${nombre}\nPromedio: ${promedio.toFixed(2)}\nResultado: ${estado}`; // Construye y devuelve el mensaje formateado
}
