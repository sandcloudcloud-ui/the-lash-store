import { Link } from 'react-router-dom'
import { formatoPrecio } from '../config.js'
import { CATEGORIAS } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { Media, Reveal } from './UI.jsx'

export default function ProductCard({ producto, delay = 0 }) {
  const { agregar } = useCart()
  const cat = CATEGORIAS.find((c) => c.id === producto.categoria)?.nombre

  return (
    <Reveal className="tarjeta" delay={delay} as="article">
      <Link to={`/producto/${producto.id}`} className="tarjeta-media" aria-label={producto.nombre}>
        {producto.destacado && <span className="tarjeta-etiqueta">Favorito del estudio</span>}
        <Media src={producto.imagen} etiqueta={producto.nombre} alt={producto.nombre} />
      </Link>
      <div className="tarjeta-info">
        <div>
          <h3 className="tarjeta-nombre">
            <Link to={`/producto/${producto.id}`}>{producto.nombre}</Link>
          </h3>
          <div className="tarjeta-cat">{cat}</div>
        </div>
        <div className="tarjeta-precio">{formatoPrecio(producto.precio)}</div>
      </div>
      <button className="tarjeta-btn" onClick={() => agregar(producto.id)}>
        Agregar a la bolsa
      </button>
    </Reveal>
  )
}
