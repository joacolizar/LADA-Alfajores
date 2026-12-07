export const guardarCarrito = (carrito) => {
    localStorage.setItem("carrito", JSON.stringify(carrito));

};

export const obtenerCarrito = () => {
    const datos = localStorage.getItem("carrito");

    if (datos) {
        return JSON.parse(datos);
    } else {
        return [];
    }
};