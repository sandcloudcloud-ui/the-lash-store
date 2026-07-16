import { Link } from 'react-router-dom'
import { MARCA, CONTACTO } from '../config.js'
import { Media } from './UI.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor">
        <div className="footer-grid">
          <div>
            <h4>Contacto</h4>
            <p>{CONTACTO.direccion}</p>
            <a href={`tel:${CONTACTO.telefono.replace(/[^+\d]/g, '')}`}>{CONTACTO.telefono}</a>
            <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>
            <h4 style={{ marginTop: 34 }}>Horario</h4>
            <p>{CONTACTO.horario}</p>
          </div>
          <div>
            <h4>Explora</h4>
            <Link to="/">Inicio</Link>
            <Link to="/tienda">Tienda</Link>
            <a href="/#cursos">Cursos</a>
            <a href="/#fundadora">El estudio</a>
          </div>
          <div style={{ aspectRatio: '16/10' }}>
            <Media etiqueta="Mapa del estudio" alt="Ubicación del estudio" />
          </div>
        </div>

        <div className="footer-marca">{MARCA}</div>

        <div className="footer-legal">
          <span>© {new Date().getFullYear()} {MARCA}. Todos los derechos reservados.</span>
          <span>Pagos procesados de forma segura por Mercado Pago</span>
        </div>
      </div>
    </footer>
  )
}
