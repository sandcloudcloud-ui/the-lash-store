import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { PRODUCTOS, CATEGORIAS } from '../data/products.js'
import { formatoPrecio } from '../config.js'
import { useCart } from '../context/CartContext.jsx'
import { Media, Reveal } from '../components/UI.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function Producto() {
  const { id } = useParams()
  const producto = PRODUCTOS.find((p) => p.id === id)
  const { agregar } = useCart()
  const [cant, setCant] = useState(1)

  if (!producto) return <Navigate to="/tienda" replace />

  const cat = CATEGORIAS.find((c) => c.id === producto.categoria)?.nombre
  const relacionados = PRODUCTOS.filter((p) => p.categoria === producto.categoria && p.id !== id).slice(0, 3)

  return (
    <main className="seccion-clara">
      <div className="contenedor producto-grid">
        <Reveal className="producto-media">
          <Media src={producto.imagen} etiqueta={producto.nombre} alt={producto.nombre} />
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">
              <Link to="/tienda">Tienda</Link> · {cat}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="display-l" style={{ margin: '20px 0 0' }}>{producto.nombre}</h1>
            <div className="producto-precio">{formatoPrecio(producto.precio)}</div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="texto-humo texto-max">{producto.descripcion}</p>
            <div className="producto-detalle">{producto.detalle}</div>
            <div className="producto-acciones">
              <div className="cantidad" aria-label="Cantidad">
                <button onClick={() => setCant(Math.max(1, cant - 1))} aria-label="Quitar una pieza">−</button>
                <span>{cant}</span>
                <button onClick={() => setCant(Math.min(20, cant + 1))} aria-label="Agregar una pieza">+</button>
              </div>
              <button className="btn btn-solido" onClick={() => agregar(producto.id, cant)}>
                Agregar a la bolsa · {formatoPrecio(producto.precio * cant)}
              </button>
            </div>
            <p className="texto-humo" style={{ fontSize: 12, marginTop: 26 }}>
              Envío a todo México · Gratis desde $1,500 MXN · Pago seguro con Mercado Pago
            </p>
          </Reveal>
        </div>
      </div>

      {relacionados.length > 0 && (
        <div className="contenedor" style={{ paddingBottom: 40 }}>
          <div className="cabecera-seccion">
            <h2 className="display-m">También te puede interesar</h2>
          </div>
          <div className="productos-grid">
            {relacionados.map((p, i) => (
              <ProductCard key={p.id} producto={p} delay={i * 0.1} />
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
