import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

actualizarContador(obtenerCarrito());

const formulario = document.getElementById("formulario-contacto");
const estado = document.getElementById("estado-formulario");

const mostrarError = (campo, texto) => {
    const grupo = campo.closest(".campo-formulario");
    const error = document.createElement("small");
    error.className = "error-campo";
    error.id = `${campo.id}-error`;
    error.textContent = `✕ ${texto}`;

    grupo.classList.add("con-error");
    campo.setAttribute("aria-invalid", "true");
    campo.setAttribute("aria-describedby", error.id);
    grupo.appendChild(error);
};

const limpiarError = (campo) => {
    const grupo = campo.closest(".campo-formulario");
    grupo.querySelector(".error-campo")?.remove();
    grupo.classList.remove("con-error");
    campo.removeAttribute("aria-invalid");
    campo.removeAttribute("aria-describedby");
};

const campos = [
    { campo: document.getElementById("nombre"), mensaje: "Ingresá tu nombre" },
    { campo: document.getElementById("apellido"), mensaje: "Ingresá tu apellido" },
    { campo: document.getElementById("email"), mensaje: "Ingresá tu correo" },
    { campo: document.getElementById("mensaje"), mensaje: "Ingresá un mensaje" }
];

const validarCampo = ({ campo, mensaje }) => {
    limpiarError(campo);

    if (campo.value.trim() === "") {
        mostrarError(campo, mensaje);
        return false;
    }

    if (campo.type === "email" && campo.validity.typeMismatch) {
        mostrarError(campo, "Ingresá un correo válido");
        return false;
    }

    return true;
};

for (const dato of campos) {
    dato.campo.addEventListener("input", () => {
        estado.textContent = "";
        if (dato.campo.hasAttribute("aria-invalid")) {
            validarCampo(dato);
        }
    });
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    estado.textContent = "";
    let primerError = null;

    for (const dato of campos) {
        if (!validarCampo(dato) && !primerError) {
            primerError = dato.campo;
        }
    }

    if (primerError) {
        primerError.focus();
        return;
    }

    estado.textContent = "✓ Formulario validado correctamente. (Envío de demostración)";
    formulario.reset();
});
