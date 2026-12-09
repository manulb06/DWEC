export const MENSAJES = {
    MENOR: "Menor de edad",
    ACTIVO: "Trabajando o estudiando",
    JUBILADO: "Jubilado",
    NO_POSITIVA: "La edad debe ser positiva",
    CON_DECIMALES: "Introduce la edad sin decimales",
    NO_NUMERO: "La edad introducida no es un número"
};

// Convierte el texto introducido a número
export function parseEdad(texto) {
    if (typeof texto !== "string" || texto.trim() === "") {
        throw new Error(MENSAJES.NO_NUMERO);
    }

    const edad = Number(texto);

    if (!Number.isFinite(edad)) {
        throw new Error(MENSAJES.NO_NUMERO);
    }

    return edad;
}

// Devuelve el tipo de usuario para una edad ya convertida a número
function tipoSegunEdad(edad) {
    if (edad < 0) {
        throw new Error(MENSAJES.NO_POSITIVA);
    }

    if (!Number.isInteger(edad)) {
        throw new Error(MENSAJES.CON_DECIMALES);
    }

    if (edad < 18) {
        return MENSAJES.MENOR;
    } else if (edad <= 65) {
        return MENSAJES.ACTIVO;
    } else {
        return MENSAJES.JUBILADO;
    }
}

// Clasifica al usuario según el texto de edad introducido.
// Muestra el resultado por consola y lo devuelve; si hay error,
// lo muestra con console.error y devuelve null.
export function clasificarEdad(texto) {
    try {
        const edad = parseEdad(texto);
        const mensaje = tipoSegunEdad(edad);
        console.log(mensaje);
        return mensaje;
    } catch (error) {
        console.error(error.message);
        return null;
    }
}
