import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MARCA } from '../config.js'
import { useCart } from '../context/CartContext.jsx'

const LINKS = [
  { to: '/', texto: 'Inicio' },
  { to: '/tienda', texto: 'Tienda' },
  { to: '/#cursos', texto: 'Cursos' },
  { to: '/#fundadora', texto: 'Estudio' },
]

export default function Nav() {
  const [compacta, setCompacta] = useState(false)
  const [menu, setMenu] = useState(false)
  const { cuenta, setAbierto } = useCart()
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setCompacta(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenu(false)
  }, [pathname])

  return (
    <>
      <header className={`nav ${compacta ? 'compacta' : ''}`}>
        <div className="nav-aviso">Envío gratis en pedidos mayores a $1,500 MXN</div>
        <div className="contenedor nav-fila">
          <button className="nav-burger" onClick={() => setMenu(true)} aria-label="Abrir menú">
            Menú
          </button>
          <nav className="nav-links" aria-label="Principal">
            {LINKS.slice(0, 2).map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link ${isActive ? 'activo' : ''}`} end>
                {l.texto}
              </NavLink>
            ))}
          </nav>
          <Link to="/" className="nav-marca">{MARCA}</Link>
          <div className="nav-acciones">
            <nav className="nav-links" aria-label="Secundaria">
              {LINKS.slice(2).map((l) => (
                <a key={l.to} href={l.to} className="nav-link">{l.texto}</a>
              ))}
            </nav>
            <button className="nav-carrito" onClick={() => setAbierto(true)}>
              Bolsa <b>{cuenta}</b>
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="menu-movil" role="dialog" aria-label="Menú">
          <button className="menu-movil-cerrar" onClick={() => setMenu(false)} aria-label="Cerrar menú">✕</button>
          {LINKS.map((l) =>
            l.to.includes('#') ? (
              <a key={l.to} href={l.to} className="nav-link" onClick={() => setMenu(false)}>{l.texto}</a>
            ) : (
              <NavLink key={l.to} to={l.to} className="nav-link" onClick={() => setMenu(false)}>{l.texto}</NavLink>
            )
          )}
        </div>
      )}
    </>
  )
}
