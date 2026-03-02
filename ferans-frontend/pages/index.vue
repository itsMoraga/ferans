<template>
  <div class="min-h-screen">

    <!-- 1. Navbar -->
    <Navbar />

    <!-- 2. Hero Section -->
    <section class="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <h1 class="text-5xl font-bold mb-4">
          Bienvenido a Ferans Perfumery
        </h1>
        <p class="text-xl mb-8">
          Perfumes, Ropa y Accesorios de Calidad
        </p>
        <NuxtLink
          to="/productos"
          class="bg-white text-pink-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors duration-200 inline-block"
        >
          Ver Catálogo
        </NuxtLink>
      </div>
    </section>

    <!-- 3. Sección Categorías -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-8">Categorías</h2>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div
            v-for="cat in categories"
            :key="cat.name"
            class="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg cursor-pointer transition-shadow duration-200"
          >
            <div class="text-4xl mb-2">{{ cat.icon }}</div>
            <p class="font-semibold">{{ cat.name }}</p>
            <p class="text-gray-500 text-sm">{{ cat.count }} productos</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Sección Productos Destacados -->
    <section class="bg-gray-100 py-12">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-8">Productos Destacados</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </section>

    <!-- 5. Footer -->
    <Footer />

  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const { categories, getFeaturedProducts } = useProducts()
const featuredProducts = getFeaturedProducts()

useSeoMeta({
  title: 'Ferans Perfumery - Tienda en Línea',
  description: 'Perfumes, ropa y accesorios de calidad'
})
</script>
