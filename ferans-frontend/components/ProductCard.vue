<template>
  <NuxtLink
    :to="`/productos/${product.id}`"
    class="group bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300 overflow-hidden block"
  >
    <!-- Imagen -->
    <div class="relative h-64 bg-gray-200">
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-full object-cover"
      />

      <!-- Badge Destacado -->
      <span
        v-if="product.featured"
        class="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold"
      >
        ⭐ Destacado
      </span>
    </div>

    <!-- Contenido -->
    <div class="p-4">
      <!-- Categoría -->
      <p class="text-xs text-gray-500 mb-1 uppercase tracking-wide">
        {{ product.category }}
      </p>

      <!-- Nombre -->
      <h3 class="font-semibold text-lg mb-2 line-clamp-1 text-gray-800">
        {{ product.name }}
      </h3>

      <!-- Precio y Stock -->
      <div class="flex items-center justify-between mb-1">
        <span class="text-2xl font-bold text-pink-600">
          L{{ product.price.toLocaleString() }}
        </span>
        <span
          :class="[
            'text-sm font-medium',
            product.stock > 10 ? 'text-green-600' : 'text-orange-600'
          ]"
        >
          {{ product.stock > 10 ? `✓ ${product.stock} disponibles` : `⚠ Solo ${product.stock} restantes` }}
        </span>
      </div>

      <!-- Botón -->
      <button
        class="w-full mt-3 bg-pink-600 text-white py-2 rounded hover:bg-pink-700 transition-colors duration-200 font-medium text-sm"
        @click.prevent="$emit('add-to-cart', product)"
      >
        Ver Detalles
      </button>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Product } from '~/composables/useProducts'

defineProps<{
  product: Product
}>()

defineEmits<{
  'add-to-cart': [product: Product]
}>()
</script>
