import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { N8N, MODO_DEMO, formatoPrecio } from '../config.js'
import { ENVIO } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { Reveal } from '../components/UI.jsx'

const INICIAL = {
  nombre: '',
  apellidos: '',
  email: '',
  telefono: '',
  calle: '',
  numero: '',
  colonia: '',
  cp: '',
  ciudad: '',
  estado: '',
  referencias: '',
}

// Validación básica en el navegador. n8n debe validar de nuevo del lado servidor.
function validar(f) {
  const e = {}
  if (f.nombre.trim().length < 2) e.nombre = 'Escribe tu nombre'
  if (f.apellidos.trim().length < 2) e.apellidos = 'Escribe tus apellidos'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = 'Revisa tu correo'
  if (!/^\d{10}$/.test(f.telefono.replace(/\D/g, ''))) e.telefono = 'Teléfono a 10 dígitos'
  if (f.calle.trim().length < 3) e.calle = 'Escribe tu calle'
  if (!f.numero.trim()) e.numero = 'Número'
  if (f.colonia.trim().length < 2) e.colonia = 'Escribe tu colonia'
  if (!/^\d{5}$/.test(f.cp)) e.cp = 'C.P. a 5 dígitos'
  if (f.ciudad.trim().length < 2) e.ciudad = 'Escribe tu ciudad'
  if (!f.estado) e.estado = 'Elige tu estado'
  return e
}

export default function Checkout() {
  const { items, subtotal, envio, total, vaciar } = useCart()
  const [form, setForm] = useState(INICIAL)
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [errorGlobal, setErrorGlobal] = useState('')
  const navigate = useNavigate()

  const set = (campo) => (ev) => setForm({ ...form, [campo]: ev.target.value })

  const pagar = async (ev) => {
    ev.preventDefault()
    const e = validar(form)
    setErrores(e)
    if (Object.keys(e).length > 0 || items.length === 0) return

    setEnviando(true)
    setErrorGlobal('')

    // Solo mandamos IDs y cantidades. n8n recalcula los precios
    // desde su propio catálogo: nunca confía en totales del navegador.
    const orden = {
      items: items.map((i) => ({ id: i.id, cantidad: i.cantidad })),
      cliente: {
        nombre: form.nombre.trim(),
        apellidos: form.apellidos.trim(),
        email: form.email.trim().toLowerCase(),
        telefono: form.telefono.replace(/\D/g, ''),
      },
      envio: {
        calle: form.calle.trim(),
        numero: form.numero.trim(),
        colonia: form.colonia.trim(),
        cp: form.cp,
        ciudad: form.ciudad.trim(),
        estado: form.estado,
        referencias: form.referencias.trim(),
        pais: 'MX',
      },
    }

    try {
      if (MODO_DEMO) {
        // Simulación local mientras configuras n8n y Mercado Pago.
        await new Promise((r) => setTimeout(r, 1400))
        vaciar()
        navigate('/confirmacion?status=approved&demo=1')
        return
      }

      const res = await fetch(N8N.crearOrden, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orden),
      })

      if (!res.ok) throw new Error(`Respuesta ${res.status}`)
      const data = await res.json()

      if (!data.init_point || !data.init_point.startsWith('https://')) {
        throw new Error('Respuesta sin init_point válido')
      }

      // Redirección al checkout seguro de Mercado Pago.
      // La tarjeta se captura únicamente en su plataforma.
      vaciar()
      window.location.href = data.init_point
    } catch (err) {
      console.error(err)
      setErrorGlobal('No pudimos iniciar el pago. Revisa tu conexión e inténtalo de nuevo.')
      setEnviando(false)
    }
  }

  if (items.length === 0) {
    return (
      <main className="seccion-clara confirmacion">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1 className="display-l" style={{ margin: '20px 0 30px' }}>
            Tu bolsa está <span className="cursiva">vacía</span>
          </h1>
          <Link to="/tienda" className="btn">Ir a la tienda</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="seccion-clara">
      <div className="contenedor checkout-grid">
        <div>
          <Reveal>
            <p className="eyebrow">Checkout</p>
            <h1 className="display-l" style={{ margin: '18px 0 40px' }}>Datos de envío</h1>
          </Reveal>

          {MODO_DEMO && (
            <Reveal delay={0.05}>
              <div className="aviso-demo">
                Modo demo activo: el pago se simula sin cargos reales. Configura tus webhooks
                de n8n en <code>src/config.js</code> para activar Mercado Pago.
              </div>
            </Reveal>
          )}

          <Reveal delay={0.1}>
            <form onSubmit={pagar} noValidate>
              <div className="campos-2">
                <Campo etiqueta="Nombre" valor={form.nombre} onChange={set('nombre')} error={errores.nombre} autoComplete="given-name" />
                <Campo etiqueta="Apellidos" valor={form.apellidos} onChange={set('apellidos')} error={errores.apellidos} autoComplete="family-name" />
              </div>
              <div className="campos-2">
                <Campo etiqueta="Correo electrónico" tipo="email" valor={form.email} onChange={set('email')} error={errores.email} autoComplete="email" />
                <Campo etiqueta="Teléfono (10 dígitos)" tipo="tel" valor={form.telefono} onChange={set('telefono')} error={errores.telefono} autoComplete="tel" />
              </div>
              <div className="campos-3">
                <Campo etiqueta="Calle" valor={form.calle} onChange={set('calle')} error={errores.calle} autoComplete="address-line1" />
                <Campo etiqueta="Número" valor={form.numero} onChange={set('numero')} error={errores.numero} />
                <Campo etiqueta="C.P." valor={form.cp} onChange={set('cp')} error={errores.cp} autoComplete="postal-code" maxLength={5} />
              </div>
              <div className="campos-3">
                <Campo etiqueta="Colonia" valor={form.colonia} onChange={set('colonia')} error={errores.colonia} autoComplete="address-level3" />
                <Campo etiqueta="Ciudad" valor={form.ciudad} onChange={set('ciudad')} error={errores.ciudad} autoComplete="address-level2" />
                <div className="campo">
                  <label htmlFor="estado">Estado</label>
                  <select id="estado" value={form.estado} onChange={set('estado')} autoComplete="address-level1">
                    <option value="">Elige tu estado</option>
                    {ENVIO.estados.map((e) => (
                      <option key={e} value={e}>{e}</option>
                    ))}
                  </select>
                  {errores.estado && <span className="error">{errores.estado}</span>}
                </div>
              </div>
              <div className="campo">
                <label htmlFor="ref">Referencias de entrega (opcional)</label>
                <textarea id="ref" rows={2} value={form.referencias} onChange={set('referencias')} maxLength={300} />
              </div>

              {errorGlobal && <p className="campo error" style={{ color: '#9c2f2f', fontSize: 13 }}>{errorGlobal}</p>}

              <button type="submit" className="btn btn-solido" style={{ width: '100%', marginTop: 10 }} disabled={enviando}>
                {enviando ? 'Preparando tu pago…' : `Pagar ${formatoPrecio(total)} con Mercado Pago`}
              </button>
            </form>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="resumen">
          <p className="eyebrow" style={{ marginBottom: 20 }}>Tu pedido</p>
          {items.map((i) => (
            <div className="resumen-item" key={i.id}>
              <span>{i.nombre} × {i.cantidad}</span>
              <span>{formatoPrecio(i.importe)}</span>
            </div>
          ))}
          <div className="resumen-item">
            <span>Envío nacional</span>
            <span>{envio === 0 ? 'Gratis' : formatoPrecio(envio)}</span>
          </div>
          {envio > 0 && (
            <div className="resumen-item" style={{ border: 'none', color: 'var(--humo)', fontSize: 11 }}>
              <span>Te faltan {formatoPrecio(ENVIO.gratisDesde - subtotal)} para envío gratis</span>
            </div>
          )}
          <div className="resumen-item" style={{ fontFamily: 'var(--display)', fontSize: 22, borderBottom: 'none', paddingTop: 18 }}>
            <span>Total</span>
            <span>{formatoPrecio(total)}</span>
          </div>
          <p className="aviso-seguro">
            Pago procesado por Mercado Pago en su plataforma cifrada. Tu tarjeta nunca
            se guarda ni pasa por este sitio. Aceptamos tarjetas, SPEI y efectivo en OXXO.
          </p>
        </Reveal>
      </div>
    </main>
  )
}

function Campo({ etiqueta, valor, onChange, error, tipo = 'text', autoComplete, maxLength }) {
  const id = etiqueta.toLowerCase().replace(/[^a-z]/g, '')
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      <input id={id} type={tipo} value={valor} onChange={onChange} autoComplete={autoComplete} maxLength={maxLength} />
      {error && <span className="error">{error}</span>}
    </div>
  )
}
