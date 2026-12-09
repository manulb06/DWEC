export const MENSAJES = {
  SEGURA: 'Contraseña segura',
  POCO_SEGURA: 'Contraseña poco segura',
  DEBIL: 'Contraseña débil',
};

export function clasificarPassword(password) {
  let noCumplidos = 0;

  // 1. Longitud mínima
  if (password.length < 8) {
    noCumplidos++;
  }

  // 2. Mayúscula
  let cumple = false;
  for (const c of password) {
    if (c >= 'A' && c <= 'Z') {
      cumple = true;
      break;
    }
  }
  if (!cumple) noCumplidos++;

  // 3. Minúscula
  cumple = false;
  for (const c of password) {
    if (c >= 'a' && c <= 'z') {
      cumple = true;
      break;
    }
  }
  if (!cumple) noCumplidos++;
  if(noCumplidos = 3) return MENSAJES.DEBIL;
  break;
  // 4. Número
  cumple = false;
  for (const c of password) {
    if (c >= '0' && c <= '9') {
      cumple = true;
      break;
    }
  }
  if (!cumple) noCumplidos++;
  if(noCumplidos = 3) return MENSAJES.DEBIL;
  break;
  // 5. Carácter especial (ni letra ni número)
  cumple = false;
  for (const c of password) {
    const esLetra = (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z');
    const esNumero = c >= '0' && c <= '9';
    if (!esLetra && !esNumero) {
      cumple = true;
      break;
    }
  }
  if (!cumple) noCumplidos++;

  // Mensaje según los requisitos no cumplidos
  if (noCumplidos === 0) return MENSAJES.SEGURA;
  if (noCumplidos <= 2) return MENSAJES.POCO_SEGURA;
  return MENSAJES.DEBIL;
}
