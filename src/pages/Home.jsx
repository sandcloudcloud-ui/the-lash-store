import { Link } from 'react-router-dom'
import { MARCA, formatoPrecio } from '../config.js'
import { PRODUCTOS } from '../data/products.js'
import { Media, Reveal } from '../components/UI.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { useCart } from '../context/CartContext.jsx'

const SERVICIOS = [
  {
    nombre: 'Extensión Clásica',
    desc: 'Una extensión por pestaña natural. Definición limpia, efecto rimel para todos los días.',
  },
  {
    nombre: 'Volumen Ruso',
    desc: 'Abanicos hechos a mano de 3 a 6 fibras ultraligeras. Densidad dramática sin peso.',
  },
  {
    nombre: 'Lash Lifting',
    desc: 'Curvatura y tinte de tu pestaña natural. Cero mantenimiento, mirada abierta por 8 semanas.',
  },
]

export default function Home() {
  const destacado = PRODUCTOS.find((p) => p.id === 'adh-ultra')
  const favoritos = PRODUCTOS.filter((p) => p.destacado).slice(0, 3)
  const { agregar } = useCart()

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-media">
          <Media etiqueta="Retrato hero en blanco y negro" alt="" />
        </div>
        <div className="contenedor hero-contenido">
          <Reveal>
            <p className="eyebrow" style={{ marginBottom: 24 }}>{MARCA} · Estudio de pestañas</p>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="display-xl hero-titulo">
              Los ojos <span className="cursiva">dicen</span> mucho
            </h1>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="hero-acciones">
              <Link to="/tienda" className="btn btn-solido">Comprar productos</Link>
              <a href="#servicios" className="btn">Para lash artists</a>
            </div>
          </Reveal>
        </div>
        <div className="contenedor hero-pie">
          <span>León · Guanajuato</span>
          <div className="hero-scroll" aria-hidden="true" />
          <span>Desde 2017</span>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="seccion" id="servicios">
        <div className="contenedor servicios-grid">
          <div>
            <Reveal><p className="eyebrow">Nuestro oficio</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-l" style={{ margin: '22px 0 40px' }}>
                Calidad real, perfección y resultados <span className="cursiva">duraderos</span>
              </h2>
            </Reveal>
            <div>
              {SERVICIOS.map((s, i) => (
                <Reveal key={s.nombre} delay={i * 0.1} className="servicio-item">
                  <span className="servicio-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="servicio-nombre">{s.nombre}</div>
                    <p className="servicio-desc">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <p className="texto-humo" style={{ marginTop: 40, fontSize: 13, maxWidth: '44ch' }}>
                Apoyamos a lash artists de todo México con formación desde cero y productos de grado profesional.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="servicios-media">
            <Media etiqueta="Pinza profesional sobre fondo negro" alt="" />
          </Reveal>
        </div>
      </section>

      {/* PRODUCTO DESTACADO */}
      <section className="seccion" style={{ background: 'var(--carbon-suave)', overflow: 'hidden' }}>
        <div className="marca-agua" aria-hidden="true">{MARCA}</div>
        <div className="contenedor destacado-grid">
          <Reveal className="destacado-media">
            <Media etiqueta="Bodegón de adhesivos" alt="" />
          </Reveal>
          <div>
            <Reveal><p className="eyebrow">Adhesivos</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-m" style={{ margin: '20px 0 18px' }}>{destacado.nombre}</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="texto-humo texto-max">{destacado.descripcion}</p>
              <div className="destacado-precio">{formatoPrecio(destacado.precio)}</div>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                <button className="btn btn-solido" onClick={() => agregar(destacado.id)}>
                  Agregar a la bolsa
                </button>
                <Link to={`/producto/${destacado.id}`} className="enlace-sub">Ver detalles</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MAYOREO */}
      <section className="seccion seccion-clara">
        <div className="contenedor mayoreo-grid">
          <Reveal className="mayoreo-caja">
            <p className="eyebrow">Programa de</p>
            <h2 className="display-m">Mayoreo</h2>
            <ul className="mayoreo-lista">
              <li><span>Desde $5,000 MXN</span><b>15% off</b></li>
              <li><span>Desde $11,000 MXN</span><b>20% off</b></li>
              <li><span>Desde $24,000 MXN</span><b>40% off</b></li>
            </ul>
            <Link to="/tienda" className="btn">Arma tu pedido</Link>
          </Reveal>
          <Reveal delay={0.15} className="mayoreo-media">
            <Media etiqueta="Bandejas de pestañas y adhesivos" alt="" />
          </Reveal>
        </div>
      </section>

      {/* FUNDADORA */}
      <section className="seccion seccion-clara" id="fundadora" style={{ paddingTop: 0 }}>
        <div className="contenedor split">
          <Reveal className="split-media">
            <Media etiqueta="Retrato de la fundadora" alt="" />
          </Reveal>
          <div>
            <Reveal><p className="eyebrow">El estudio</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-l" style={{ margin: '20px 0 30px' }}>
                La <span className="cursiva">fundadora</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="texto-humo texto-max" style={{ marginBottom: 18 }}>
                Bajo un concepto minimalista de enfoque, calidad y distinción, ha trabajado con modelos,
                actrices y figuras del mundo del entretenimiento durante casi una década.
              </p>
              <p className="texto-humo texto-max">
                Hoy dedica el estudio a formar a la siguiente generación de lash artists en México,
                con técnica precisa y productos que respetan la pestaña natural.
              </p>
              <div className="firma">Aquí va tu firma</div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CURSOS */}
      <section className="seccion" id="cursos" style={{ overflow: 'hidden' }}>
        <div className="marca-agua" aria-hidden="true">Cursos</div>
        <div className="contenedor split">
          <div>
            <Reveal><p className="eyebrow">Formación</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-l" style={{ margin: '20px 0 30px' }}>
                Nuestros cursos de <span className="cursiva">certificación</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="texto-humo texto-max" style={{ marginBottom: 36 }}>
                Nuestro propósito es entregar calidad real y perfección en cada set de extensiones,
                y acompañar a cada artista desde su primera pestaña hasta su propio estudio.
              </p>
              <a href="#contacto" className="btn">Quiero más información</a>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="split-media">
            <Media etiqueta="Perfil de modelo con pestañas" alt="" />
          </Reveal>
        </div>
      </section>

      {/* MARQUESINA */}
      <div className="marquesina" aria-hidden="true">
        <div className="marquesina-pista">
          {[...Array(2)].map((_, i) => (
            <span key={i}>
              Fibra coreana premium · Retención de 8 semanas · Hecho para artistas · Envíos a todo México ·{' '}
            </span>
          ))}
        </div>
      </div>

      {/* FAVORITOS */}
      <section className="seccion seccion-clara">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <div>
              <Reveal><p className="eyebrow">Selección</p></Reveal>
              <Reveal delay={0.1}>
                <h2 className="display-m" style={{ marginTop: 18 }}>Favoritos del estudio</h2>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <Link to="/tienda" className="enlace-sub">Ver toda la tienda</Link>
            </Reveal>
          </div>
          <div className="productos-grid" style={{ paddingBottom: 0 }}>
            {favoritos.map((p, i) => (
              <ProductCard key={p.id} producto={p} delay={i * 0.12} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
