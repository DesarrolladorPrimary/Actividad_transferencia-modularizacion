// Funcion que calcula el subtotal multiplicando el precio por la cantidad
export function Subtotal(precio, cantidad) { // Exporta una funcion que recibe el precio unitario y la cantidad
    return cantidad * precio; // Retorna el producto de la cantidad por el precio (subtotal)
}

// Funcion que calcula el IVA (19%) sobre el total sin IVA
export function calculariva(TotalSinIva) { // Exporta una funcion que recibe el total sin IVA
    return TotalSinIva * 0.19; // Calcula y devuelve el 19% del total como valor de IVA
}

// Funcion flecha que calcula el total sumando el subtotal y el IVA
export const Calculartotalconiva = (TotalSinIva, iva) => TotalSinIva + iva; // Exporta una funcion flecha que suma el total sin IVA y el IVA para obtener el total final
