import { crearTarjeta, actualizarContador } from "./ui.js";
import { obtenerCarrito } from "./storage.js";

const contenedor = document.getElementById("contenedor-productos");

const obtenerProductos = async () => {

    try {

        const respuesta = await fetch("./data/productos.json");

        if (!respuesta.ok) {
            throw new Error("No se pudieron obtener los productos");
        }

        const productos = await respuesta.json();

        for (let i = 0; i < productos.length; i++) {
            const tarjeta = crearTarjeta(productos[i]);
            contenedor.appendChild(tarjeta);
        }

    } catch (error) {

        console.error(error);

        contenedor.innerHTML = `
            <p>No se pudieron cargar los productos.
            Intentá nuevamente más tarde.</p>
        `;
    }
};

obtenerProductos();
actualizarContador(obtenerCarrito());