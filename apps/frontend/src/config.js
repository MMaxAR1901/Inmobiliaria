// Datos de contacto del negocio. Cámbialos antes de publicar.
export const CONTACTO = {
  // Número con lada de país, solo dígitos. Ej.: '5215512345678'
  whatsapp: '',
  direccion: '[DIRECCIÓN DE OFICINA]',
  telefono: '[TELÉFONO]',
  correo: '[CORREO]',
  ciudad: 'Ciudad de México',
  redes: {
    facebook: '',
    instagram: '',
  },
}

/** Enlace a WhatsApp con un mensaje ya escrito. */
export function enlaceWhatsApp(mensaje = '') {
  const texto = mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''
  return `https://wa.me/${CONTACTO.whatsapp}${texto}`
}
