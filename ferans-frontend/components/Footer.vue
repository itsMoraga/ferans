<template>
  <footer class="bg-gray-800 text-white mt-12 py-8">
    <div class="max-w-7xl mx-auto px-4">

      <!-- Grid principal -->
      <div class="grid md:grid-cols-3 gap-8">

        <!-- Columna 1: Información -->
        <div>
          <h3 class="text-xl font-bold mb-3">🌸 Ferans Perfumery</h3>
          <p class="text-gray-400">
            Perfumes, ropa y accesorios de calidad para ti.
          </p>
        </div>

        <!-- Columna 2: Enlaces -->
        <div>
          <h4 class="font-bold mb-3">Enlaces</h4>
          <ul class="space-y-2">
            <li>
              <NuxtLink
                to="/productos"
                class="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Catálogo
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="#"
                class="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Sobre Nosotros
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="#"
                class="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Contacto
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Columna 3: Contacto -->
        <div>
          <h4 class="font-bold mb-3">Contáctanos</h4>
          <ul class="space-y-2 text-gray-400">
            <li>📱 WhatsApp: +504 3396-8621</li>
            <li>📧 info@ferans.hn</li>
            <li>📍 Atlantida, Honduras</li>
          </ul>
        </div>

      </div>

      <!-- Footer bottom -->
      <div class="border-t border-gray-700 mt-6 pt-6 text-center text-gray-400 text-sm">
        © 2026 Ferans Perfumery. Proyecto Universitario de Vinculación.
      </div>

    </div>
  </footer>
</template>
