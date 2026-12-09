import { describe, it, expect } from 'vitest';
import { clasificarPassword, MENSAJES } from './contrasena.js';

describe('clasificarPassword', () => {
  it('considera segura una que cumple los 5 requisitos', () => {
    expect(clasificarPassword('Ab1_cdef')).toBe(MENSAJES.SEGURA);
    expect(clasificarPassword('Clave_123')).toBe(MENSAJES.SEGURA);
  });

  it('considera poco segura si falla 1 requisito', () => {
    expect(clasificarPassword('Abcdefg1')).toBe(MENSAJES.POCO_SEGURA);
  });

  it('considera poco segura si fallan 2 requisitos', () => {
    expect(clasificarPassword('Abcdefgh')).toBe(MENSAJES.POCO_SEGURA);
  });

  it('considera débil si fallan más de 2 requisitos', () => {
    expect(clasificarPassword('abcdefgh')).toBe(MENSAJES.DEBIL);
    expect(clasificarPassword('abc')).toBe(MENSAJES.DEBIL);
  });
});
