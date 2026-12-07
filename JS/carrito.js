import { obtenerCarrito } from "./storage.js";
import { crearProductoCarrito, actualizarContador } from "./ui.js";
import { agregarAlCarrito, disminuirCantidad, eliminarProducto, calcularTotal, vaciarCarrito } from "./funcionesCarrito.js";

const contenedor = document.getElementById("contenedor-carrito");

const dialogo = document.getElementById("dialogo-carrito");

const confirmarAccion = (titulo, mensaje, textoBoton) => {
    document.getElementById("titulo-dialogo").textContent = titulo;
    document.getElementById("mensaje-dialogo").textContent = mensaje;
    dialogo.querySelector(".btn-confirmar").textContent = textoBoton;
    dialogo.returnValue = "cancelar";

    return new Promise((resolve) => {
        dialogo.addEventListener("close", () => {
            resolve(dialogo.returnValue === "confirmar");
        }, { once: true });

        dialogo.showModal();
    });
};

const renderizarCarrito = () => {

    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    contenedor.innerHTML = "";

    if (carrito.length > 0) {

        for (let i = 0; i < carrito.length; i++) {

            const tarjeta = crearProductoCarrito(carrito[i]);

            const boton = tarjeta.querySelector(".btn-aumentar");

            boton.addEventListener("click", () => {
                agregarAlCarrito(carrito[i]);
                renderizarCarrito();
            });

            const botonDisminuir = tarjeta.querySelector(".btn-disminuir");

            botonDisminuir.addEventListener("click", () => {
                disminuirCantidad(carrito[i].id);
                renderizarCarrito();
            });
            const botonEliminar = tarjeta.querySelector(".btn-eliminar");

            botonEliminar.addEventListener("click", async () => {
                const confirmado = await confirmarAccion(
                    "¿Eliminar producto?",
                    `Se quitarán todas las unidades de ${carrito[i].nombre}.`,
                    "Eliminar"
                );

                if (confirmado) {
                    eliminarProducto(carrito[i].id);
                    renderizarCarrito();
                }
            });

            contenedor.appendChild(tarjeta);
        }
        const total = document.createElement("h2");

        total.textContent = `TOTAL: $${calcularTotal()}`;

        contenedor.appendChild(total);
        const botonVaciar = document.createElement("button");

        botonVaciar.textContent = "Vaciar carrito";
        botonVaciar.className = "btn-vaciar";

        botonVaciar.addEventListener("click", async () => {
            const confirmado = await confirmarAccion(
                "¿Vaciar el carrito?",
                "Se eliminarán todos los productos de tu carrito.",
                "Vaciar carrito"
            );

            if (confirmado) {
                vaciarCarrito();
                renderizarCarrito();
            }
        });

        contenedor.appendChild(botonVaciar);

    } else {

        contenedor.innerHTML = `
            <p>Tu carrito está vacío.</p>
            <a href="../index.html" class="btn btn-volver">
                VOLVER A LA TIENDA
            </a>
        `;
    }
};

renderizarCarrito();