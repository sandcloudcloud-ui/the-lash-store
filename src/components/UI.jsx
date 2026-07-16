import { useEffect, useRef, useState } from 'react'
import { MARCA } from '../config.js'

/* Preloader cinematográfico: contador, línea de progreso y salida en cortina. */
export function Preloader({ onFin }) {
  const [p, setP] = useState(0)
  const [saliendo, setSaliendo] = useState(false)

  useEffect(() => {
    let valor = 0
    const timer = setInterval(() => {
      valor += Math.random() * 14 + 4
      if (valor >= 100) {
        valor = 100
        clearInterval(timer)
        setTimeout(() => setSaliendo(true), 500)
        setTimeout(onFin, 1500)
      }
      setP(Math.floor(valor))
    }, 160)
    return () => clearInterval(timer)
  }, [onFin])

  return (
    <div className={`preloader ${saliendo ? 'saliendo' : ''}`} aria-hidden={saliendo}>
      <div className="preloader-marca">{MARCA}</div>
      <div className="preloader-linea">
        <span style={{ '--p': p / 100 }} />
      </div>
      <div className="preloader-num">{String(p).padStart(3, '0')}</div>
    </div>
  )
}

/* Reveal: anima los hijos al entrar en viewport. delay en segundos. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} ${className}`}
      style={{ '--d': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Placeholder de imagen: si le pasas src la muestra, si no, un lienzo elegante. */
export function Media({ src, alt = '', etiqueta }) {
  if (src) {
    return <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  }
  return (
    <div className="ph" role="img" aria-label={alt || etiqueta || 'Imagen pendiente'}>
      <span>{etiqueta || alt || 'Tu imagen aquí'}</span>
    </div>
  )
}
