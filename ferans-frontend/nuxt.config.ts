// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Directorio fuente en la raíz del proyecto (estructura Nuxt 3 tradicional)
  srcDir: '.',

  // Módulos
  modules: ['@nuxtjs/tailwindcss'],

  // Metadatos de la aplicación
  app: {
    head: {
      title: 'Ferans Perfumery - Tienda en Línea',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Perfumes, ropa y accesorios de calidad'
        }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  },

  // Configuración de Tailwind CSS
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.js',
    exposeConfig: false,
    injectPosition: 0,
    viewer: true
  }
})
