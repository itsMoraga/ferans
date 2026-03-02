<template>
  <footer class="bg-secondary-800 text-white py-12 mt-auto">
    <div class="container-main">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
        <!-- Marca -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <span class="text-2xl">🌸</span>
            <span class="text-xl font-bold">Ferans <span class="text-primary">Perfumery</span></span>
          </div>
          <p class="text-secondary-300 text-sm leading-relaxed">
            Perfumes, ropa y accesorios de calidad para quienes aprecian lo mejor.
          </p>
        </div>

        <!-- Links -->
        <div>
          <h4 class="font-semibold mb-4 text-white">Navegación</h4>
          <ul class="space-y-2">
            <li v-for="link in footerLinks" :key="link.to">
              <NuxtLink :to="link.to" class="text-secondary-300 hover:text-primary transition-colors text-sm">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contacto -->
        <div>
          <h4 class="font-semibold mb-4 text-white">Contacto</h4>
          <ul class="space-y-2 text-secondary-300 text-sm">
            <li>📧 info@feransperfumery.com</li>
            <li>📱 +1 (555) 000-0000</li>
            <li>📍 Ciudad, País</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-secondary-700 pt-6 text-center text-secondary-400 text-sm">
        © {{ new Date().getFullYear() }} Ferans Perfumery. Todos los derechos reservados.
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const footerLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Productos', to: '/productos' },
  { label: 'Administración', to: '/admin' }
]
</script>
