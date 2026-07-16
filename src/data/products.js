// ============================================================
// CATÁLOGO MOCK
// Reemplaza con tus productos reales. El campo "imagen" acepta
// cualquier URL o import; si es null se muestra un placeholder
// elegante con el nombre del producto.
// IMPORTANTE (seguridad): n8n debe tener su propia copia de este
// catálogo (o una hoja/DB) y recalcular los precios ahí. Nunca
// confíes en los totales que manda el navegador.
// ============================================================

export const CATEGORIAS = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'pestanas', nombre: 'Pestañas' },
  { id: 'adhesivos', nombre: 'Adhesivos' },
  { id: 'herramientas', nombre: 'Herramientas' },
  { id: 'cuidado', nombre: 'Cuidado' },
]

export const PRODUCTOS = [
  {
    id: 'ext-clasica-c015',
    nombre: 'Bandeja Clásica C 0.15',
    categoria: 'pestanas',
    precio: 420,
    descripcion:
      'Bandeja de 16 líneas en curva C, grosor 0.15. Fibra de seda mate, ultra ligera, para un efecto natural rimel.',
    detalle: 'Largos mixtos 8 a 15 mm · Fibra PBT coreana · Base firme de fácil despegue',
    imagen: null,
    destacado: true,
  },
  {
    id: 'ext-rusa-d007',
    nombre: 'Bandeja Volumen Ruso D 0.07',
    categoria: 'pestanas',
    precio: 480,
    descripcion:
      'Bandeja de 16 líneas en curva D, grosor 0.07 para abanicos de volumen ruso 3D a 6D. Negro profundo.',
    detalle: 'Largos mixtos 9 a 16 mm · Abanicos estables · Retención superior',
    imagen: null,
    destacado: true,
  },
  {
    id: 'ext-mega-l005',
    nombre: 'Bandeja Mega Volumen L 0.05',
    categoria: 'pestanas',
    precio: 520,
    descripcion:
      'Curva L dramática en 0.05 para mega volumen. Efecto lifting inmediato en miradas caídas.',
    detalle: 'Largos mixtos 10 a 16 mm · Punta fina · Cuerpo uniforme',
    imagen: null,
  },
  {
    id: 'adh-ultra',
    nombre: 'Adhesivo Ultra',
    categoria: 'adhesivos',
    precio: 690,
    descripcion:
      'Nuestro adhesivo insignia. Secado de 0.5 a 1 segundo y retención de hasta 8 semanas. Para artistas avanzadas.',
    detalle: '5 ml · Viscosidad baja · Humedad ideal 45 a 65% · Vapor mínimo',
    imagen: null,
    destacado: true,
  },
  {
    id: 'adh-sensible',
    nombre: 'Adhesivo Piel Sensible',
    categoria: 'adhesivos',
    precio: 590,
    descripcion:
      'Fórmula baja en cianoacrilato para clientas sensibles. Secado de 2 a 3 segundos y retención de 5 a 6 semanas.',
    detalle: '5 ml · Sin látex · Vapor casi nulo · Ideal para principiantes',
    imagen: null,
  },
  {
    id: 'pinza-recta',
    nombre: 'Pinza Recta Pro',
    categoria: 'herramientas',
    precio: 350,
    descripcion:
      'Pinza de aislamiento en acero japonés con punta de precisión milimétrica. Balance perfecto en mano.',
    detalle: 'Acero inoxidable · Punta calibrada a mano · Estuche incluido',
    imagen: null,
  },
  {
    id: 'pinza-curva',
    nombre: 'Pinza Curva Volumen',
    categoria: 'herramientas',
    precio: 380,
    descripcion:
      'Curvatura de 45 grados diseñada para crear y colocar abanicos de volumen sin cerrarlos.',
    detalle: 'Acero inoxidable · Tensión media · Cierre uniforme en toda la punta',
    imagen: null,
  },
  {
    id: 'primer',
    nombre: 'Primer Proteico',
    categoria: 'cuidado',
    precio: 290,
    descripcion:
      'Elimina residuos de grasa y proteína de la pestaña natural antes de la aplicación. Mejora la retención hasta 30%.',
    detalle: '15 ml · pH balanceado · Aroma neutro',
    imagen: null,
  },
  {
    id: 'removedor',
    nombre: 'Removedor en Crema',
    categoria: 'cuidado',
    precio: 320,
    descripcion:
      'Remueve extensiones en 3 minutos sin escurrimientos ni irritación. Textura densa de trabajo limpio.',
    detalle: '15 g · Sin ardor · Enriquecido con aloe',
    imagen: null,
  },
  {
    id: 'espuma',
    nombre: 'Espuma Limpiadora de Pestañas',
    categoria: 'cuidado',
    precio: 260,
    descripcion:
      'Limpieza diaria para clientas con extensiones. Libre de aceites, prolonga la vida del set.',
    detalle: '50 ml · Oil free · Con brocha de limpieza incluida',
    imagen: null,
    destacado: true,
  },
  {
    id: 'kit-lifting',
    nombre: 'Kit Lash Lifting',
    categoria: 'pestanas',
    precio: 1450,
    descripcion:
      'Kit profesional completo para 25 servicios de lifting: lociones, moldes de silicón, tinte y herramientas.',
    detalle: '3 lociones · 5 tallas de moldes · Tinte negro azabache · Manual técnico',
    imagen: null,
  },
  {
    id: 'kit-inicio',
    nombre: 'Kit Artista Inicial',
    categoria: 'herramientas',
    precio: 1890,
    descripcion:
      'Todo lo necesario para comenzar: 2 bandejas, adhesivo sensible, pinzas, primer y parches de gel.',
    detalle: 'Curaduría de estudio · Ahorra 18% vs compra individual',
    imagen: null,
  },
]

export const ENVIO = {
  costoNacional: 149,
  gratisDesde: 1500,
  estados: [
    'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas',
    'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México',
    'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit',
    'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí',
    'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas',
  ],
}
