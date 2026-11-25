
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

    if (Number.isNaN(edad)) {
        throw new Error(MENSAJES.NO_NUMERO);
    }

    return edad;
}

// Clasifica al usuario según su edad
export function clasificarEdad(edad) {
    if (typeof edad !== "number" || Number.isNaN(edad)) {
        throw new Error(MENSAJES.NO_NUMERO);
    }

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

