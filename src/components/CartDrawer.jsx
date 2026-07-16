import { useNavigate } from 'react-router-dom'
import { formatoPrecio } from '../config.js'
import { useCart } from '../context/CartContext.jsx'
import { Media } from './UI.jsx'

export default function CartDrawer() {
  const { items, subtotal, envio, total, abierto, setAbierto, actualizar, quitar } = useCart()
  const navigate = useNavigate()

  const irCheckout = () => {
    setAbierto(false)
    navigate('/checkout')
  }

  return (
    <>
      <div className={`carrito-fondo ${abierto ? 'abierto' : ''}`} onClick={() => setAbierto(false)} />
      <aside className={`carrito ${abierto ? 'abierto' : ''}`} aria-hidden={!abierto} aria-label="Bolsa de compras">
        <div className="carrito-cabeza">
          <span className="carrito-titulo">Tu bolsa</span>
          <button className="carrito-cerrar" onClick={() => setAbierto(false)} aria-label="Cerrar bolsa">✕</button>
        </div>

        <div className="carrito-items">
          {items.length === 0 && <p className="carrito-vacio">Tu bolsa está vacía, por ahora.</p>}
          {items.map((i) => (
            <div className="carrito-item" key={i.id}>
              <Media src={i.imagen} etiqueta={i.nombre} alt={i.nombre} />
              <div>
                <div className="carrito-item-nombre">{i.nombre}</div>
                <div className="carrito-item-precio">{formatoPrecio(i.precio)} c/u</div>
                <div className="cantidad">
                  <button onClick={() => actualizar(i.id, i.cantidad - 1)} aria-label="Quitar una pieza">−</button>
                  <span>{i.cantidad}</span>
                  <button onClick={() => actualizar(i.id, i.cantidad + 1)} aria-label="Agregar una pieza">+</button>
                </div>
              </div>
              <div style={{ textAlign: 'right', display: 'grid', gap: 12, justifyItems: 'end' }}>
                <span style={{ fontFamily: 'var(--display)', fontSize: 17 }}>{formatoPrecio(i.importe)}</span>
                <button className="carrito-quitar" onClick={() => quitar(i.id)}>Quitar</button>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="carrito-pie">
            <div className="carrito-fila"><span>Subtotal</span><span>{formatoPrecio(subtotal)}</span></div>
            <div className="carrito-fila"><span>Envío</span><span>{envio === 0 ? 'Gratis' : formatoPrecio(envio)}</span></div>
            <div className="carrito-fila total"><span>Total</span><span>{formatoPrecio(total)}</span></div>
            <button className="btn btn-solido" style={{ width: '100%', marginTop: 20 }} onClick={irCheckout}>
              Finalizar compra
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
