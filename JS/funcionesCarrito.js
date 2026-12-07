import { guardarCarrito, obtenerCarrito } from "./storage.js";

let carrito = obtenerCarrito();

export const agregarAlCarrito = (producto) => {

    const productoExistente = carrito.find(
        item => item.id === producto.id
    );

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    guardarCarrito(carrito);

};
export const disminuirCantidad = (id) => {

    const productoExistente = carrito.find(
        item => item.id === id
    );

    if (productoExistente) {

        if (productoExistente.cantidad > 1) {
            productoExistente.cantidad--;
        } else {
            carrito = carrito.filter(item => item.id !== id);
        }

        guardarCarrito(carrito);
    }
};
export const eliminarProducto = (id) => {

    carrito = carrito.filter(item => item.id !== id);

    guardarCarrito(carrito);
};
export const calcularTotal = () => {
    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio * carrito[i].cantidad;
    }

    return total;
};
export const vaciarCarrito = () => {
    carrito = [];

    guardarCarrito(carrito);
};
