// Importamos las funciones Subtotal, calculariva y Calculartotalconiva desde el archivo producto.js ubicado en la carpeta modulos
import { Subtotal, calculariva, Calculartotalconiva } from "./modulos/producto.js"; // Trae las funciones necesarias para hacer los cálculos de factura

// Pedimos al usuario el nombre del primer producto
let nombre1 = prompt("Ingrese el nombre: "); // Solicita y guarda el nombre del primer producto
// Pedimos el precio del primer producto y lo convertimos a decimal
let precio1 = parseFloat(prompt("Ingrese el precio: ")); // Solicita el precio del primer producto y lo convierte a número decimal
// Pedimos la cantidad del primer producto y la convertimos a entero
let cantidad1 = parseInt(prompt("Ingrese la cantidad: ")); // Solicita la cantidad del primer producto y la convierte a número entero

// Repetimos el mismo proceso para el segundo producto
let nombre2 = prompt("Ingrese el nombre: "); // Solicita y guarda el nombre del segundo producto
let precio2 = parseFloat(prompt("Ingrese el precio: ")); // Solicita el precio del segundo producto y lo convierte a número decimal
let cantidad2 = parseInt(prompt("Ingrese la cantidad: ")); // Solicita la cantidad del segundo producto y la convierte a número entero

// Repetimos el mismo proceso para el tercer producto
let nombre3 = prompt("Ingrese el nombre: "); // Solicita y guarda el nombre del tercer producto
let precio3 = parseFloat(prompt("Ingrese el precio: ")); // Solicita el precio del tercer producto y lo convierte a número decimal
let cantidad3 = parseInt(prompt("Ingrese la cantidad: ")); // Solicita la cantidad del tercer producto y la convierte a número entero

// Calculamos el subtotal de cada producto usando la funcion Subtotal
let Subtotal1 = Subtotal(precio1, cantidad1); // Calcula el subtotal del primer producto multiplicando precio por cantidad
let Subtotal2 = Subtotal(precio2, cantidad2); // Calcula el subtotal del segundo producto
let Subtotal3 = Subtotal(precio3, cantidad3); // Calcula el subtotal del tercer producto

// Sumamos los tres subtotales para obtener el total sin IVA
let TotalSinIva = Subtotal1 + Subtotal2 + Subtotal3; // Suma los tres subtotales para obtener el total antes de impuestos

// Calculamos el IVA (19%) sobre el total sin IVA
let iva = calculariva(TotalSinIva); // Llama a la función calculariva para obtener el IVA del total sin IVA

// Calculamos el total final sumando el total sin IVA y el IVA
let Totalconiva = Calculartotalconiva(TotalSinIva, iva); // Suma el total sin IVA y el IVA para obtener el total a pagar

// Mostramos los resultados al usuario usando alert
alert(`total sin iva ${TotalSinIva} iva: ${iva} Total a pagar ${Totalconiva}`); // Muestra un mensaje con el total sin IVA, el IVA y el total a pagar
