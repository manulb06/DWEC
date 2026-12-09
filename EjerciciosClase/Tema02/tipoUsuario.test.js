import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MENSAJES, clasificarEdad } from './tipoUsuario.js';

describe('clasificarEdad', () => {
  let logSpy;
  let errorSpy;

  beforeEach(() => {
    logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(['0', '1', '5', '17'])('con %s muestra "Menor de edad"', (edad) => {
    expect(clasificarEdad(edad)).toBe(MENSAJES.MENOR);
    expect(logSpy).toHaveBeenCalledWith(MENSAJES.MENOR);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it.each(['18', '40', '65', '  33 '])('con %s muestra "Trabajando o estudiando"', (edad) => {
    expect(clasificarEdad(edad)).toBe(MENSAJES.ACTIVO);
    expect(logSpy).toHaveBeenCalledWith(MENSAJES.ACTIVO);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it.each(['66', '80', '120'])('con %s muestra "Jubilado"', (edad) => {
    expect(clasificarEdad(edad)).toBe(MENSAJES.JUBILADO);
    expect(logSpy).toHaveBeenCalledWith(MENSAJES.JUBILADO);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it.each(['-1', '-5'])('con %s muestra error de positivo', (edad) => {
    expect(clasificarEdad(edad)).toBeNull();
    expect(errorSpy).toHaveBeenCalledWith(MENSAJES.NO_POSITIVA);
    expect(logSpy).not.toHaveBeenCalled();
  });

  it.each(['0.5', '18.5'])('con %s muestra error de decimales', (edad) => {
    expect(clasificarEdad(edad)).toBeNull();
    expect(errorSpy).toHaveBeenCalledWith(MENSAJES.CON_DECIMALES);
    expect(logSpy).not.toHaveBeenCalled();
  });

  it.each(['hola', 'abc', '', '   ', 20, null, undefined, true, {}])(
    'con %s muestra error de no número',
    (edad) => {
      expect(clasificarEdad(edad)).toBeNull();
      expect(errorSpy).toHaveBeenCalledWith(MENSAJES.NO_NUMERO);
      expect(logSpy).not.toHaveBeenCalled();
    },
  );
});
