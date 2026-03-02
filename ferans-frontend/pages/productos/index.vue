<template>
  <div class="min-h-screen">

    <!-- 1. Navbar -->
    <Navbar />

    <!-- 2. Main Content -->
    <main class="container mx-auto px-4 py-8">

      <!-- A. Título -->
      <h1 class="text-4xl font-bold mb-8">Catálogo de Productos</h1>

      <!-- B. Panel de filtros -->
      <div class="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-4 items-end">

        <!-- Búsqueda -->
        <div class="flex flex-col gap-1">
          <label class="text-sm font-medium text-gray-600">Buscar</label>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Nombre del producto..."
            class="border rounded px-3 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <!-- Categoría -->
        <div class="flex flex-col gap-1">
          <label class="text-sm font-medium text-gray-600">Categoría</label>
          <select
            v-model="selectedCategory"
            class="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="">Todas</option>
            <option value="Perfumes">Perfumes</option>
            <option value="Ropa Hombre">Ropa Hombre</option>
            <option value="Ropa Mujer">Ropa Mujer</option>
            <option value="Bolsos">Bolsos</option>
            <option value="Accesorios">Accesorios</option>
          </select>
        </div>

        <!-- Género -->
        <div class="flex flex-col gap-1">
          <label class="text-sm font-medium text-gray-600">Género</label>
          <select
            v-model="selectedGender"
            class="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="">Todos</option>
            <option value="Hombre">Hombre</option>
            <option value="Mujer">Mujer</option>
            <option value="Unisex">Unisex</option>
          </select>
        </div>

        <!-- Indicador de resultados -->
        <p class="text-sm text-gray-500 ml-auto self-end">
          {{ filteredProducts.length }} producto{{ filteredProducts.length !== 1 ? 's' : '' }} encontrado{{ filteredProducts.length !== 1 ? 's' : '' }}
        </p>

      </div>

      <!-- C. Grid de productos -->
      <div
        v-if="filteredProducts.length > 0"
        class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- D. Mensaje vacío -->
      <div
        v-else
        class="text-center py-12"
      >
        <p class="text-xl text-gray-500">No se encontraron productos</p>
        <p class="text-gray-400 mt-2">Intenta con otros filtros o términos de búsqueda</p>
        <button
          class="mt-4 text-pink-600 hover:underline text-sm"
          @click="resetFilters"
        >
          Limpiar filtros
        </button>
      </div>

    </main>

    <!-- 3. Footer -->
    <Footer />

  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const { products } = useProducts()

const searchQuery = ref('')
const selectedCategory = ref('')
const selectedGender = ref('')

const filteredProducts = computed(() =>
  products.value.filter(product => {
    const matchesSearch =
      !searchQuery.value ||
      product.name.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesCategory =
      !selectedCategory.value ||
      product.category === selectedCategory.value

    const matchesGender =
      !selectedGender.value ||
      product.gender === selectedGender.value

    return matchesSearch && matchesCategory && matchesGender
  })
)

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
  selectedGender.value = ''
}

useSeoMeta({
  title: 'Catálogo de Productos - Ferans Perfumery',
  description: 'Explora nuestra colección de perfumes, ropa y accesorios'
})
</script>
