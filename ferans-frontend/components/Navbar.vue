<template>
  <nav class="bg-pink-600 shadow-lg h-16">
    <div class="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">

      <!-- IZQUIERDA: Logo -->
      <NuxtLink
        to="/"
        class="flex items-center gap-2 text-white text-xl font-bold hover:text-pink-100 transition-colors duration-200"
      >
        <span>🌸</span>
        <span>Ferans Perfumery</span>
      </NuxtLink>

      <!-- CENTRO: Links de navegación (solo desktop) -->
      <div class="hidden md:flex items-center space-x-6 text-white font-medium">
        <NuxtLink
          to="/"
          class="hover:text-pink-200 transition-colors duration-200"
          active-class="text-pink-200 underline underline-offset-4"
        >
          Inicio
        </NuxtLink>

        <NuxtLink
          to="/productos"
          class="hover:text-pink-200 transition-colors duration-200"
          active-class="text-pink-200 underline underline-offset-4"
        >
          Catálogo
        </NuxtLink>

        <NuxtLink
          to="/carrito"
          class="hover:text-pink-200 transition-colors duration-200"
          active-class="text-pink-200 underline underline-offset-4"
        >
          Carrito 🛒 ({{ cartCount }})
        </NuxtLink>
      </div>

      <!-- DERECHA: Botón Admin -->
      <NuxtLink
        to="/admin"
        class="bg-pink-800 text-white px-4 py-2 rounded hover:bg-pink-900 transition-colors duration-200 font-medium text-sm"
      >
        Admin
      </NuxtLink>

    </div>
  </nav>
</template>

<script setup lang="ts">
const cartCount = ref(0)
</script>
