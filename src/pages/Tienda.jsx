import { useState } from 'react'
import { PRODUCTOS, CATEGORIAS } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { Reveal } from '../components/UI.jsx'

export default function Tienda() {
  const [cat, setCat] = useState('todos')
  const lista = cat === 'todos' ? PRODUCTOS : PRODUCTOS.filter((p) => p.categoria === cat)

  return (
    <main className="seccion-clara" style={{ minHeight: '100vh' }}>
      <div className="contenedor tienda-cabeza">
        <Reveal><p className="eyebrow">La tienda</p></Reveal>
        <Reveal delay={0.1}>
          <h1 className="display-xl" style={{ marginTop: 18 }}>
            Todo para tu <span className="cursiva">mirada</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="filtros" role="tablist" aria-label="Filtrar por categoría">
            {CATEGORIAS.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                className={`filtro ${cat === c.id ? 'activo' : ''}`}
                onClick={() => setCat(c.id)}
              >
                {c.nombre}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="contenedor productos-grid">
        {lista.map((p, i) => (
          <ProductCard key={p.id} producto={p} delay={(i % 3) * 0.1} />
        ))}
      </div>
    </main>
  )
}
