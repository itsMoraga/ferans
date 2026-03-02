# segundo AVANCE - FRONTEND FERANS PERFUMERY

**Proyecto:** Sistema E-Commerce — Ferans Perfumery
**Asignatura:** Desarrollo de Aplicaciones de Vanguardia
**Alumno:** Ale Moraga
**Fecha:** 1 de marzo de 2026


---

## 1. Introducción

Ferans Perfumery es un sistema de comercio electrónico desarrollado como proyecto de vinculación universitaria. La plataforma permite a los usuarios explorar y adquirir perfumes, ropa y accesorios de calidad, con un área pública para clientes y un panel administrativo para la gestión del negocio.

Este segundo avance corresponde al desarrollo completo del **frontend** de la aplicación, implementado con tecnologías modernas del ecosistema Vue/Nuxt, siguiendo las mejores prácticas de desarrollo web contemporáneo.

---

## 2. Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|---|---|---|
| **Nuxt.js 3** | ^4.3.1 | Framework fullstack basado en Vue 3 |
| **Vue 3** | ^3.5.28 | Biblioteca de UI reactiva |
| **Composition API** | — | Patrón de organización de lógica en Vue 3 |
| **Tailwind CSS** | ^3.4.0 | Framework de estilos utilitarios |
| **@nuxtjs/tailwindcss** | ^6.12.0 | Integración oficial Tailwind + Nuxt |
| **TypeScript** | — | Tipado estático para mayor robustez |
| **Vite** | ^7.3.1 | Herramienta de build ultrarrápida |
| **Nitro** | ^2.13.1 | Servidor universal de Nuxt |

### Justificación de la elección tecnológica

- **Nuxt 3** ofrece SSR (Server-Side Rendering), generación estática y routing automático basado en sistema de archivos, reduciendo la configuración manual.
- **Tailwind CSS** permite construir interfaces responsivas de forma ágil mediante clases utilitarias, sin necesidad de escribir CSS personalizado.
- **TypeScript** garantiza la integridad del código a través de tipado estático, facilitando el mantenimiento y la detección temprana de errores.
- **Composition API** de Vue 3 permite agrupar la lógica por funcionalidad, mejorando la reutilización mediante composables.

---

## 3. Estructura del Proyecto

```
ferans-frontend/
│
├── pages/                          # Rutas automáticas (file-based routing)
│   ├── index.vue                   # Página de inicio
│   ├── carrito.vue                 # Carrito de compras
│   ├── productos/
│   │   ├── index.vue               # Catálogo con filtros
│   │   └── [id].vue                # Detalle dinámico de producto
│   └── admin/
│       ├── index.vue               # Dashboard administrativo
│       └── productos.vue           # Gestión de productos
│
├── components/                     # Componentes reutilizables
│   ├── Navbar.vue                  # Barra de navegación pública
│   ├── ProductCard.vue             # Tarjeta de producto
│   └── Footer.vue                  # Pie de página
│
├── composables/                    # Lógica reutilizable (Composition API)
│   └── useProducts.ts              # Estado y mock data de productos
│
├── layouts/                        # Layouts de página
│   └── default.vue                 # Layout base con Navbar y Footer
│
├── assets/
│   └── css/
│       └── tailwind.css            # Directivas y componentes Tailwind
│
├── public/
│   ├── images/                     # Imágenes estáticas
│   └── favicon.ico
│
├── docs/                           # Documentación académica
│   ├── segundo_AVANCE.md            # Este documento
│   └── screenshots/                # Capturas de pantalla
│
├── nuxt.config.ts                  # Configuración del proyecto
├── tailwind.config.js              # Paleta de colores personalizada
├── tsconfig.json                   # Configuración TypeScript
├── package.json                    # Dependencias y scripts
└── README.md                       # Instrucciones de instalación
```

---

## 4. Páginas Implementadas

### 4.1 Página de Inicio (`/`)

**Descripción:** Página principal del e-commerce que da la bienvenida al usuario con una interfaz visual atractiva.

**Funcionalidades:**
- Banner hero con gradiente rosa-púrpura y llamada a la acción
- Sección de 5 categorías de productos con iconos y conteo
- Grid de productos destacados usando el componente `ProductCard`
- Navegación integrada con `Navbar` y `Footer`

**Componentes usados:** `Navbar`, `ProductCard`, `Footer`
**Composable:** `useProducts()` → `getFeaturedProducts()`, `categories`

**Ruta de captura:** `docs/screenshots/01-inicio.png`

---

### 4.2 Catálogo de Productos (`/productos`)

**Descripción:** Página de listado completo del catálogo con sistema de filtros combinables en tiempo real.

**Funcionalidades:**
- Panel de filtros con 3 controles: búsqueda por texto, categoría y género
- Filtrado reactivo combinado (los 3 filtros se aplican simultáneamente)
- Contador de resultados actualizado en tiempo real
- Grid responsive: 1 columna en móvil, 3 en tablet, 4 en desktop
- Mensaje de "sin resultados" con botón para limpiar filtros
- Cada producto renderizado con `ProductCard`

**Variables reactivas:** `searchQuery`, `selectedCategory`, `selectedGender`
**Computed:** `filteredProducts` (combina los 3 filtros con AND lógico)

**Ruta de captura:** `docs/screenshots/02-catalogo.png`

---

### 4.3 Detalle de Producto (`/productos/[id]`)

**Descripción:** Página dinámica de detalle para cada producto, accesible mediante su ID en la URL.

**Funcionalidades:**
- Ruta dinámica con parámetro `[id]` resuelto vía `useRoute()`
- Imagen del producto a pantalla completa
- Breadcrumb de navegación: Inicio → Catálogo → Producto
- Indicador de stock con color verde (>10) o naranja (≤10)
- Selector de cantidad con validación `min=1` y `max=stock`
- **Botón "Agregar al Carrito"** con confirmación por alerta
- **Botón "Pedir por WhatsApp"** que genera un mensaje automático con nombre, precio, cantidad y total calculado
- Manejo del caso "producto no encontrado"

**Computed:** `whatsappLink` → recalculado dinámicamente al cambiar la cantidad

**Ruta de captura:** `docs/screenshots/03-detalle.png`

---

### 4.4 Carrito de Compras (`/carrito`)

**Descripción:** Página del carrito con gestión de items y resumen de compra.

**Funcionalidades:**
- Lista de productos con imagen, nombre, categoría y precio
- Controles de cantidad por item (+ / −)
- Eliminación de items individuales (botón 🗑️)
- Al reducir cantidad a 0, el item se elimina automáticamente
- Resumen con subtotal, costo de envío fijo (L100) y total
- **Checkout por WhatsApp** con listado completo del pedido
- Estado "carrito vacío" con link al catálogo

**Computed reactivos:** `subtotal`, `total`, `whatsappCheckout`

**Ruta de captura:** `docs/screenshots/04-carrito.png`

---

### 4.5 Dashboard Administrativo (`/admin`)

**Descripción:** Panel de control exclusivo para administradores con diseño corporativo diferenciado.

**Funcionalidades:**
- Navbar administrativo independiente (tema `bg-gray-800`, sin Navbar público)
- 4 tarjetas de métricas con colores distintos: Ventas, Pedidos, Productos, Clientes
- `totalProducts` calculado desde `useProducts()` (dato real del composable)
- 3 accesos rápidos: Gestionar Productos (funcional), Pedidos, Reportes
- Tabla de pedidos recientes con badges de estado coloreados:
  - 🟡 Pendiente, 🟢 Confirmado, 🔵 Enviado
- Link "Ver Tienda" para volver al área pública

**Ruta de captura:** `docs/screenshots/05-admin-dashboard.png`

---

### 4.6 Gestión de Productos (`/admin/productos`)

**Descripción:** Tabla administrativa para visualizar y gestionar el catálogo de productos.

**Funcionalidades:**
- Navbar con link "← Volver al Dashboard"
- Botón "+ Agregar Producto" que abre un modal
- Tabla con todos los productos del composable: imagen, nombre, categoría, precio, stock, estado y acciones
- Stock con color rojo (`text-red-600`) si < 5 unidades, verde si ≥ 5
- Badge "Activo" en verde para cada producto
- Botones "Editar" y "Eliminar" por fila
- Modal básico con overlay oscuro, cierre al clic externo y botón Cerrar

**Estado:** `showAddModal = ref(false)`

**Ruta de captura:** `docs/screenshots/06-admin-productos.png`

---

## 5. Componentes Desarrollados

### 5.1 `Navbar.vue`

Barra de navegación del área pública presente en todas las páginas del cliente.

| Elemento | Detalle |
|---|---|
| Fondo | `bg-pink-600` |
| Logo | 🌸 "Ferans Perfumery" → link a `/` |
| Links (desktop) | Inicio, Catálogo, Carrito 🛒 (con contador) |
| Botón Admin | Link a `/admin` con `bg-pink-800` |
| Responsivo | Links ocultos en móvil con `hidden md:flex` |

### 5.2 `ProductCard.vue`

Tarjeta reutilizable para mostrar un producto en cualquier grid.

| Elemento | Detalle |
|---|---|
| Prop | `product: Product` (tipado con interfaz TypeScript) |
| Evento | `add-to-cart` emitido al hacer clic en el botón |
| Enlace | Todo el card envuelto en `NuxtLink` a `/productos/:id` |
| Badge | "⭐ Destacado" visible solo si `product.featured === true` |
| Stock | Verde si > 10, naranja si ≤ 10, con texto descriptivo |
| Hover | `shadow-xl` + `transform -translate-y-1` con transición suave |

### 5.3 `Footer.vue`

Pie de página del área pública con información de contacto y enlaces.

| Elemento | Detalle |
|---|---|
| Fondo | `bg-gray-800 text-white` |
| Grid | 3 columnas en desktop, 1 en móvil |
| Col 1 | Nombre e icono de la marca |
| Col 2 | Links de navegación con `NuxtLink` |
| Col 3 | Datos de contacto (WhatsApp, email, ubicación) |
| Bottom | Año y texto de proyecto universitario |

---

## 6. Datos Mock — Composable `useProducts()`

El composable centraliza todos los datos de productos y expone funciones helper reutilizables en cualquier página.

### Interfaz TypeScript

```typescript
interface Product {
  id: number
  name: string
  category: 'Perfumes' | 'Ropa Hombre' | 'Ropa Mujer' | 'Bolsos' | 'Accesorios'
  gender: 'Hombre' | 'Mujer' | 'Unisex'
  price: number        // En Lempiras (L)
  stock: number
  image: string        // URL de Unsplash
  description: string
  featured: boolean
}
```

### Catálogo de Productos Mock

| ID | Nombre | Categoría | Género | Precio | Destacado |
|----|--------|-----------|--------|--------|-----------|
| 1 | Chanel No. 5 | Perfumes | Mujer | L850 | ✅ |
| 2 | Dior Sauvage | Perfumes | Hombre | L920 | ✅ |
| 3 | Camisa Polo Blanca | Ropa Hombre | Hombre | L350 | ❌ |
| 4 | Vestido Floral Elegante | Ropa Mujer | Mujer | L650 | ✅ |
| 5 | Bolso de Cuero Premium | Bolsos | Mujer | L1,200 | ✅ |
| 6 | Reloj Deportivo | Accesorios | Unisex | L450 | ❌ |
| 7 | Carolina Herrera 212 | Perfumes | Mujer | L780 | ✅ |
| 8 | Camisa Formal Negra | Ropa Hombre | Hombre | L420 | ❌ |

### Categorías

| Categoría | Ícono | Productos |
|-----------|-------|-----------|
| Perfumes | 🌸 | 3 |
| Ropa Hombre | 👔 | 2 |
| Ropa Mujer | 👗 | 1 |
| Bolsos | 👜 | 1 |
| Accesorios | ⌚ | 1 |

### Funciones Helper

| Función | Tipo de retorno | Descripción |
|---------|-----------------|-------------|
| `getFeaturedProducts()` | `Product[]` | Retorna los 5 productos con `featured: true` |
| `getProductById(id)` | `Product \| undefined` | Busca por ID |
| `getProductsByCategory(cat)` | `Product[]` | Filtra por categoría exacta |
| `getProductsByGender(gender)` | `Product[]` | Filtra por género (incluye Unisex) |
| `searchProducts(query)` | `Product[]` | Búsqueda en nombre, descripción y categoría |

---

## 7. Paleta de Colores Personalizada

```javascript
// tailwind.config.js
colors: {
  primary: {
    DEFAULT: '#E91E63',   // Rosa — color principal de la marca
    // Escala completa: 50 → 900
  },
  secondary: {
    DEFAULT: '#1F2937',   // Gris oscuro — textos y fondos dark
    // Escala completa: 50 → 900
  }
}
```

---

## 8. Scripts Disponibles

```bash
npm install        # Instalar dependencias
npm run dev        # Servidor de desarrollo (http://localhost:3000)
npm run build      # Build de producción
npm run preview    # Vista previa del build
```

---

## 9. Pendiente para Próximos Avances

- [ ] Integración con API backend (Laravel o Node.js)
- [ ] Sistema de autenticación para el panel admin
- [ ] Carrito persistente con `localStorage` o `Pinia`
- [ ] Pasarela de pago real
- [ ] Formulario completo de agregar/editar productos
- [ ] Gestión de pedidos en tiempo real
- [ ] Subida de imágenes de productos
- [ ] Pruebas unitarias con Vitest

---


