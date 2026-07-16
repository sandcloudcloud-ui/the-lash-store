# The Lash Store · Tienda de pestañas de lujo

Sitio multipágina en React (Vite + React Router) con landing editorial en blanco y negro, tienda con carrito, checkout con Mercado Pago y backend preparado para n8n.

## Correr en local

```bash
npm install
npm run dev
```

Build de producción (Netlify): `npm run build`, carpeta de salida `dist`. El archivo `public/_redirects` ya está incluido para que las rutas de React Router funcionen al recargar.

## Estructura

```
src/
  config.js            Marca, contactos y webhooks de n8n (todo se configura aquí)
  data/products.js     Catálogo mock, categorías y reglas de envío
  context/CartContext  Carrito con persistencia en localStorage (solo ids y cantidades)
  components/          Nav, carrito lateral, footer, preloader, reveals, placeholders
  pages/               Home, Tienda, Producto, Checkout, Confirmación
n8n/
  workflow-crear-orden.json   Workflow importable para n8n
```

## Cambiar marca, textos e imágenes

- Nombre de la marca: `MARCA` en `src/config.js`. Se propaga a todo el sitio.
- Productos reales: edita `src/data/products.js`. El campo `imagen` acepta cualquier URL o import; mientras sea `null` se muestra un placeholder elegante con el nombre.
- Imágenes de secciones: busca los componentes `<Media etiqueta="..." />` en `src/pages/Home.jsx` y pásales `src`.

## Modo demo

Mientras las URLs en `N8N` (src/config.js) contengan la palabra `REEMPLAZA`, el checkout corre en modo demo: valida el formulario, simula el pago y muestra la confirmación sin llamar a nada externo. Perfecto para enseñar el sitio antes de conectar pagos.

## Conectar n8n + Mercado Pago (Checkout Pro)

### 1. Importa el workflow

En tu n8n (n8n.srv1195259.hstgr.cloud) importa `n8n/workflow-crear-orden.json`. El flujo es:

Webhook (POST) → Validar y recalcular precios → Crear preferencia en Mercado Pago → Responder `{ init_point, order_id }`.

### 2. Credencial de Mercado Pago

Crea una credencial tipo Header Auth en n8n:

- Name: `Authorization`
- Value: `Bearer TU_ACCESS_TOKEN`

El Access Token lo obtienes en el panel de desarrolladores de Mercado Pago (usa primero las credenciales de prueba). Asígnala al nodo HTTP Request.

### 3. Ajusta URLs

- En el nodo de Mercado Pago: reemplaza `TU-DOMINIO.com` en `back_urls` por tu dominio real y revisa `notification_url`.
- En el nodo Responder: pon tu dominio en `Access-Control-Allow-Origin`.
- En `src/config.js`: pega la URL de producción del webhook en `N8N.crearOrden`.

### 4. Webhook de notificaciones (recomendado)

Crea un segundo workflow con un Webhook en `cilare-notificacion-mp`. Mercado Pago le manda un POST con `data.id` cuando cambia un pago. Ahí consulta `GET https://api.mercadopago.com/v1/payments/{id}` con la misma credencial, y si `status === 'approved'` registra la orden (Google Sheets, correo, WhatsApp, lo que quieras). Nunca marques una orden como pagada solo porque el cliente regresó a `/confirmacion`: la fuente de verdad es esta notificación.

## Modelo de seguridad

- Los datos de tarjeta se capturan únicamente en la plataforma cifrada de Mercado Pago (Checkout Pro). Este sitio nunca los ve, guarda ni transmite. Así se cumple PCI sin certificarte tú.
- El Access Token vive solo en n8n como credencial. Nunca en el frontend, nunca en el repo.
- El navegador solo envía ids y cantidades. n8n recalcula todos los precios desde su propio catálogo, así nadie puede pagar $1 editando el request.
- Validación doble: en el navegador para UX y en n8n del lado servidor.
- El frontend valida que `init_point` sea una URL https antes de redirigir.
- CORS restringido a tu dominio en la respuesta del webhook.
- Todo viaja por HTTPS (Netlify y tu VPS ya lo tienen).

## Checklist antes de salir a producción

1. Reemplazar catálogo mock con productos, precios e imágenes reales (en ambos lados: frontend y nodo de n8n).
2. Probar el flujo completo con credenciales de prueba de Mercado Pago y tarjetas de test.
3. Cambiar a credenciales productivas.
4. Configurar el webhook de notificaciones y su registro de órdenes.
5. Revisar textos de contacto, horario y dirección en `src/config.js`.
