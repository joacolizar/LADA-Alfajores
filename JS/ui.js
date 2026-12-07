import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
export const crearTarjeta = (producto) => {
    const tarjeta = document.createElement("article");

    tarjeta.className = "card text-dark";

    tarjeta.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <p>$${producto.precio}</p>
        <button class="btn bg-secondary text-dark">
            Agregar al carrito
        </button>
    `;

    const boton = tarjeta.querySelector("button");

    boton.addEventListener("click", () => {
        agregarAlCarrito(producto);
        actualizarContador(obtenerCarrito());
        mostrarMensaje("Producto agregado al carrito");
    });

    return tarjeta;
};
export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito");

    if (contador) {
        let total = 0;

        for (let i = 0; i < carrito.length; i++) {
            total += carrito[i].cantidad;
        }

        contador.textContent = total;
    }
};
export const crearProductoCarrito = (producto) => {
    const tarjeta = document.createElement("article");

    tarjeta.className = "producto-carrito";

    tarjeta.innerHTML = `
        <img src="${producto.imagen.replace("./", "../")}"
             alt="${producto.nombre}">

        <div class="info-producto-carrito">
            <h3>${producto.nombre}</h3>
            <p>Precio unitario: $${producto.precio}</p>

            <div class="controles-cantidad">
                <button class="btn-disminuir">-</button>
                <span>${producto.cantidad}</span>
                <button class="btn-aumentar">+</button>
            </div>

            <button class="btn-eliminar">Eliminar</button>
        </div>

        <div class="subtotal-producto">
            <p>Subtotal</p>
            <strong>$${producto.precio * producto.cantidad}</strong>
        </div>
    `;

    return tarjeta;
};
let temporizadorNotificacion;

export const mostrarMensaje = (texto) => {
    let notificacion = document.querySelector(".notificacion");

    if (!notificacion) {
        notificacion = document.createElement("div");
        notificacion.className = "notificacion";
        notificacion.setAttribute("role", "status");
        document.body.appendChild(notificacion);
    }

    notificacion.textContent = `✓ ${texto}`;
    ubicarNotificacion(notificacion);

    clearTimeout(temporizadorNotificacion);
    temporizadorNotificacion = setTimeout(() => {
        notificacion.remove();
    }, 3000);
};

const ubicarNotificacion = (notificacion) => {
    const enlace = document.getElementById("contador-carrito")?.closest("a");
    const posicion = enlace?.getBoundingClientRect();
    const margen = 12;

    if (posicion && posicion.top >= 0 && posicion.bottom + notificacion.offsetHeight + 2 * margen <= window.innerHeight) {
        notificacion.style.top = `${posicion.bottom + margen}px`;
        const izquierda = posicion.left + posicion.width / 2 - notificacion.offsetWidth / 2;
        notificacion.style.left = `${Math.max(margen, Math.min(izquierda, window.innerWidth - notificacion.offsetWidth - margen))}px`;
    } else {
        // Si el menú quedó fuera de la pantalla, el aviso sigue visible arriba.
        notificacion.style.top = `${margen}px`;
        notificacion.style.left = `${Math.max(margen, window.innerWidth - notificacion.offsetWidth - margen)}px`;
    }
};

const actualizarPosicionAviso = () => {
    const notificacion = document.querySelector(".notificacion");
    if (notificacion) ubicarNotificacion(notificacion);
};

window.addEventListener("scroll", actualizarPosicionAviso, { passive: true });
window.addEventListener("resize", actualizarPosicionAviso);
