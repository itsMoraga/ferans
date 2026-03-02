# 🌸 Ferans Perfumery — Frontend

E-commerce de perfumes, ropa y accesorios desarrollado con **Nuxt 3**, **Vue 3** y **Tailwind CSS**.

> Proyecto Universitario de Vinculación — Atlantida, Honduras

---

## 🚀 Instalación

```bash
npm install
```

## ▶️ Ejecutar en desarrollo

```bash
npm run dev
```

El servidor inicia en **http://localhost:3000**

## 📦 Build para producción

```bash
npm run build
npm run preview
```

---

## 🗺️ Rutas disponibles

| Ruta | Descripción |
|------|-------------|
| `/` | Página principal con hero, categorías y destacados |
| `/productos` | Catálogo con filtros por nombre, categoría y género |
| `/productos/:id` | Detalle de producto + botón WhatsApp |
| `/carrito` | Carrito de compras con resumen y checkout |
| `/admin` | Dashboard administrativo con métricas |
| `/admin/productos` | Gestión del catálogo de productos |

---

## 🛠️ Tecnologías

| Tecnología | Versión | Uso |
|------------|---------|-----|
| [Nuxt 3](https://nuxt.com) | ^3/4 | Framework fullstack Vue |
| [Vue 3](https://vuejs.org) | ^3.5 | UI reactiva |
| [Tailwind CSS](https://tailwindcss.com) | ^3.4 | Estilos utilitarios |
| [@nuxtjs/tailwindcss](https://tailwindcss.nuxtjs.org) | ^6.12 | Integración Tailwind + Nuxt |
| TypeScript | — | Tipado estático |

---

## 📁 Estructura del proyecto

```
ferans-frontend/
├── pages/
│   ├── index.vue              # Home
│   ├── carrito.vue            # Carrito
│   ├── productos/
│   │   ├── index.vue          # Catálogo con filtros
│   │   └── [id].vue           # Detalle de producto
│   └── admin/
│       ├── index.vue          # Dashboard
│       └── productos.vue      # Gestión productos
├── components/
│   ├── Navbar.vue             # Barra de navegación pública
│   ├── ProductCard.vue        # Tarjeta de producto reutilizable
│   └── Footer.vue             # Pie de página
├── composables/
│   └── useProducts.ts         # Estado y datos mock de productos
├── assets/css/
│   └── tailwind.css           # Estilos base y componentes
├── public/images/             # Imágenes estáticas
├── tailwind.config.js         # Paleta personalizada (primary, secondary)
└── nuxt.config.ts             # Configuración del proyecto
```

---

## 🎨 Paleta de colores

| Token | Color | Hex |
|-------|-------|-----|
| `primary` | Rosa | `#E91E63` |
| `secondary` | Gris oscuro | `#1F2937` |

---

## 📱 Contacto

- 📱 WhatsApp: +504 3396-8621
- 📧 info@ferans.hn
- 📍 Atlantida, Honduras
