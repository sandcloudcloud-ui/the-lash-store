import { Link, useSearchParams } from 'react-router-dom'

// Mercado Pago regresa aquí vía back_urls con ?status=approved|pending|rejected
// y payment_id / merchant_order_id como parámetros.
const MENSAJES = {
  approved: {
    titulo: 'Gracias por tu compra',
    texto: 'Tu pago fue aprobado. Te enviamos la confirmación y el número de guía a tu correo.',
  },
  pending: {
    titulo: 'Pago en proceso',
    texto: 'Tu pago está pendiente de confirmación. Te avisaremos por correo en cuanto se acredite.',
  },
  rejected: {
    titulo: 'El pago no se completó',
    texto: 'Tu banco rechazó la operación. Puedes intentarlo de nuevo con otro método de pago.',
  },
}

export default function Confirmacion() {
  const [params] = useSearchParams()
  const status = params.get('status') || 'approved'
  const demo = params.get('demo') === '1'
  const pago = params.get('payment_id')
  const m = MENSAJES[status] || MENSAJES.approved

  return (
    <main className="seccion-clara confirmacion">
      <div>
        <p className="eyebrow">{demo ? 'Pedido demo' : 'Pedido'}</p>
        <h1 className="display-l" style={{ margin: '22px 0 24px', maxWidth: '14ch', marginInline: 'auto' }}>
          {m.titulo.split(' ').slice(0, -1).join(' ')}{' '}
          <span className="cursiva">{m.titulo.split(' ').slice(-1)}</span>
        </h1>
        <p className="texto-humo texto-max" style={{ marginInline: 'auto', marginBottom: 14 }}>{m.texto}</p>
        {pago && (
          <p className="eyebrow" style={{ marginBottom: 30 }}>Referencia de pago: {pago}</p>
        )}
        {demo && (
          <p className="texto-humo" style={{ fontSize: 12, marginBottom: 30 }}>
            Este pedido fue simulado en modo demo. No se realizó ningún cargo.
          </p>
        )}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/tienda" className="btn btn-solido">Seguir comprando</Link>
          <Link to="/" className="btn">Volver al inicio</Link>
        </div>
      </div>
    </main>
  )
}
