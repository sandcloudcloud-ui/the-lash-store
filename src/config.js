// ============================================================
// CONFIGURACIÓN CENTRAL
// Cambia el nombre de la marca y los webhooks de n8n aquí.
// El frontend NUNCA guarda tokens ni datos de tarjeta.
// El Access Token de Mercado Pago vive SOLO en n8n.
// ============================================================

export const MARCA = 'The Lash Store'
export const MARCA_TAGLINE = 'Estudio de pestañas'

// Webhooks de tu n8n (VPS Hostinger). Reemplaza los paths por los tuyos.
// Mientras contengan "REEMPLAZA", el sitio corre en MODO DEMO:
// el checkout simula el pago sin llamar a nada externo.
export const N8N = {
  // POST: recibe { items, cliente, envio } y debe responder
  // { init_point: 'https://...', order_id: '...' } (preferencia de Mercado Pago)
  crearOrden: 'https://n8n.srv1195259.hstgr.cloud/webhook/REEMPLAZA-crear-orden',

  // POST: formulario de contacto { nombre, email, mensaje }
  contacto: 'https://n8n.srv1195259.hstgr.cloud/webhook/REEMPLAZA-contacto',
}

export const MODO_DEMO = Object.values(N8N).some((u) => u.includes('REEMPLAZA'))

export const MONEDA = 'MXN'

export const formatoPrecio = (n) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: MONEDA,
    minimumFractionDigits: 0,
  }).format(n)

export const CONTACTO = {
  telefono: '+52 (477) 000 0000',
  email: 'hola@cilare.mx',
  direccion: 'Blvd. Ejemplo 123, León, Guanajuato',
  horario: 'Lun a Vie: 9am a 7:30pm · Sáb: 9am a 4pm',
  instagram: 'https://instagram.com/',
}
