/**
 * Genera un enlace oficial de WhatsApp (wa.me) seguro para celulares y escritorio.
 * Limpia caracteres no numéricos del teléfono y codifica tildes/espacios del mensaje.
 */
export function construirEnlaceWhatsapp(
  numeroTelefono: string,
  mensaje: string
): string {
  const numeroLimpio = numeroTelefono.replace(/\D/g, '');
  const mensajeCodificado = encodeURIComponent(mensaje.trim());

  return `https://wa.me/${numeroLimpio}?text=${mensajeCodificado}`;
}