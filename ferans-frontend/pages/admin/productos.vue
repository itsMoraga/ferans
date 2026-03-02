<template>
  <div class="bg-gray-100 min-h-screen">

    <!-- 1. Navbar Admin -->
    <nav class="bg-gray-800 text-white">
      <div class="container mx-auto px-4 h-16 flex items-center justify-between">
        <NuxtLink
          to="/admin"
          class="text-xl font-bold hover:text-gray-300 transition-colors duration-200"
        >
          ← Volver al Dashboard
        </NuxtLink>
        <span class="text-xl">Gestión de Productos</span>
      </div>
    </nav>

    <!-- 2. Main Content -->
    <main class="container mx-auto px-4 py-8">

      <!-- A. Encabezado con acción -->
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold">Productos</h1>
        <button
          class="bg-pink-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-pink-700 transition-colors duration-200"
          @click="showAddModal = true"
        >
          + Agregar Producto
        </button>
      </div>

      <!-- B. Tabla de productos -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr class="text-gray-600 text-sm">
              <th class="text-left p-4 font-semibold">Imagen</th>
              <th class="text-left p-4 font-semibold">Nombre</th>
              <th class="text-left p-4 font-semibold">Categoría</th>
              <th class="text-left p-4 font-semibold">Precio</th>
              <th class="text-left p-4 font-semibold">Stock</th>
              <th class="text-left p-4 font-semibold">Estado</th>
              <th class="text-left p-4 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="product in products"
              :key="product.id"
              class="border-b hover:bg-gray-50 transition-colors duration-150"
            >
              <!-- Imagen -->
              <td class="p-4">
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="w-16 h-16 object-cover rounded"
                />
              </td>

              <!-- Nombre -->
              <td class="p-4 font-medium text-gray-800">{{ product.name }}</td>

              <!-- Categoría -->
              <td class="p-4 text-gray-600">{{ product.category }}</td>

              <!-- Precio -->
              <td class="p-4 font-bold text-pink-600">L{{ product.price.toLocaleString() }}</td>

              <!-- Stock -->
              <td
                class="p-4 font-medium"
                :class="product.stock < 5 ? 'text-red-600' : 'text-green-600'"
              >
                {{ product.stock }} uds.
              </td>

              <!-- Estado -->
              <td class="p-4">
                <span class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Activo
                </span>
              </td>

              <!-- Acciones -->
              <td class="p-4 whitespace-nowrap">
                <button class="text-blue-600 hover:underline mr-3 font-medium text-sm">
                  Editar
                </button>
                <button class="text-red-600 hover:underline font-medium text-sm">
                  Eliminar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </main>

    <!-- C. Modal Agregar Producto -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      @click="showAddModal = false"
    >
      <div
        class="bg-white rounded-lg p-8 max-w-md w-full"
        @click.stop
      >
        <h2 class="text-2xl font-bold mb-4">Agregar Producto</h2>
        <p class="text-gray-600 mb-4">
          Formulario de agregar producto (próximamente)
        </p>
        <button
          class="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700 transition-colors duration-200 font-medium"
          @click="showAddModal = false"
        >
          Cerrar
        </button>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const { products } = useProducts()
const showAddModal = ref(false)

useSeoMeta({
  title: 'Gestión de Productos - Admin Ferans',
  description: 'Administra el catálogo de productos de Ferans Perfumery'
})
</script>
