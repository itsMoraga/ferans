<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <div class="container-main">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2">
          <span class="text-2xl">🌸</span>
          <span class="text-xl font-bold text-secondary-800">
            Ferans <span class="text-primary">Perfumery</span>
          </span>
        </NuxtLink>

        <!-- Navegación Desktop -->
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-secondary-600 hover:text-primary font-medium transition-colors duration-200"
            active-class="text-primary"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- Acciones -->
        <div class="flex items-center gap-4">
          <button class="text-secondary-600 hover:text-primary transition-colors" title="Carrito">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
          <button class="btn-primary hidden md:block">
            Iniciar Sesión
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Productos', to: '/productos' },
  { label: 'Admin', to: '/admin' }
]
</script>
