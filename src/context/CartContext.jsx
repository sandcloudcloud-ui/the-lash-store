import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { PRODUCTOS, ENVIO } from '../data/products.js'

const CartContext = createContext(null)
const STORAGE_KEY = 'cilare_carrito_v1'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw)
      // Solo guardamos id y cantidad; los precios siempre se leen del catálogo.
      return parsed.filter((i) => PRODUCTOS.some((p) => p.id === i.id))
    } catch {
      return []
    }
  })
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* almacenamiento no disponible */
    }
  }, [items])

  const agregar = (id, cantidad = 1) => {
    setItems((prev) => {
      const existe = prev.find((i) => i.id === id)
      if (existe) {
        return prev.map((i) =>
          i.id === id ? { ...i, cantidad: Math.min(i.cantidad + cantidad, 20) } : i
        )
      }
      return [...prev, { id, cantidad: Math.min(cantidad, 20) }]
    })
    setAbierto(true)
  }

  const actualizar = (id, cantidad) => {
    setItems((prev) =>
      cantidad <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, cantidad: Math.min(cantidad, 20) } : i))
    )
  }

  const quitar = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const vaciar = () => setItems([])

  const detalle = useMemo(
    () =>
      items
        .map((i) => {
          const p = PRODUCTOS.find((x) => x.id === i.id)
          return p ? { ...p, cantidad: i.cantidad, importe: p.precio * i.cantidad } : null
        })
        .filter(Boolean),
    [items]
  )

  const subtotal = detalle.reduce((s, i) => s + i.importe, 0)
  const envio = subtotal === 0 ? 0 : subtotal >= ENVIO.gratisDesde ? 0 : ENVIO.costoNacional
  const total = subtotal + envio
  const cuenta = detalle.reduce((s, i) => s + i.cantidad, 0)

  const value = {
    items: detalle,
    cuenta,
    subtotal,
    envio,
    total,
    abierto,
    setAbierto,
    agregar,
    actualizar,
    quitar,
    vaciar,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}
