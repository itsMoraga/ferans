<template>
  <div class="bg-gray-100 min-h-screen">

    <!-- 1. Navbar Admin personalizado -->
    <nav class="bg-gray-800 text-white">
      <div class="container mx-auto px-4 h-16 flex items-center justify-between">
        <span class="text-xl font-bold">📊 Panel Administrativo - Ferans</span>
        <div class="flex items-center gap-4">
          <NuxtLink to="/" class="hover:text-gray-300 transition-colors duration-200">
            Ver Tienda
          </NuxtLink>
          <button class="hover:text-gray-300 transition-colors duration-200">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>

    <!-- 2. Main Content -->
    <main class="container mx-auto px-4 py-8">

      <!-- A. Tarjetas de métricas -->
      <div class="grid md:grid-cols-4 gap-6 mb-8">

        <!-- Ventas Hoy -->
        <div class="bg-white p-6 rounded-lg shadow">
          <p class="text-gray-500 text-sm mb-1">Ventas Hoy</p>
          <p class="text-3xl font-bold text-pink-600">L2,450</p>
          <p class="text-green-600 text-sm mt-1">↑ 12% vs ayer</p>
        </div>

        <!-- Pedidos Pendientes -->
        <div class="bg-white p-6 rounded-lg shadow">
          <p class="text-gray-500 text-sm mb-1">Pedidos Pendientes</p>
          <p class="text-3xl font-bold text-orange-600">8</p>
          <p class="text-gray-500 text-sm mt-1">Requieren atención</p>
        </div>

        <!-- Productos -->
        <div class="bg-white p-6 rounded-lg shadow">
          <p class="text-gray-500 text-sm mb-1">Productos</p>
          <p class="text-3xl font-bold text-blue-600">{{ totalProducts }}</p>
          <p class="text-red-600 text-sm mt-1">3 con stock bajo</p>
        </div>

        <!-- Clientes -->
        <div class="bg-white p-6 rounded-lg shadow">
          <p class="text-gray-500 text-sm mb-1">Clientes</p>
          <p class="text-3xl font-bold text-purple-600">45</p>
          <p class="text-gray-500 text-sm mt-1">12 nuevos este mes</p>
        </div>

      </div>

      <!-- B. Accesos rápidos -->
      <div class="grid md:grid-cols-3 gap-6">

        <!-- Gestionar Productos -->
        <NuxtLink
          to="/admin/productos"
          class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow duration-200 block"
        >
          <div class="text-4xl mb-3">📦</div>
          <h3 class="text-xl font-bold mb-2">Gestionar Productos</h3>
          <p class="text-gray-500">Agregar, editar o eliminar productos del catálogo</p>
        </NuxtLink>

        <!-- Pedidos -->
        <div class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow duration-200 cursor-pointer">
          <div class="text-4xl mb-3">📋</div>
          <h3 class="text-xl font-bold mb-2">Pedidos</h3>
          <p class="text-gray-500">Gestiona y actualiza el estado de los pedidos</p>
        </div>

        <!-- Reportes -->
        <div class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow duration-200 cursor-pointer">
          <div class="text-4xl mb-3">📊</div>
          <h3 class="text-xl font-bold mb-2">Reportes</h3>
          <p class="text-gray-500">Visualiza el rendimiento y estadísticas de la tienda</p>
        </div>

      </div>

      <!-- C. Tabla de pedidos recientes -->
      <div class="bg-white rounded-lg shadow mt-8 p-6">
        <h2 class="text-2xl font-bold mb-4">Pedidos Recientes</h2>

        <table class="w-full">
          <thead>
            <tr class="border-b text-gray-600">
              <th class="text-left py-3 font-semibold">ID</th>
              <th class="text-left py-3 font-semibold">Cliente</th>
              <th class="text-left py-3 font-semibold">Productos</th>
              <th class="text-left py-3 font-semibold">Total</th>
              <th class="text-left py-3 font-semibold">Estado</th>
              <th class="text-left py-3 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="order in recentOrders"
              :key="order.id"
              class="border-b hover:bg-gray-50 transition-colors duration-150"
            >
              <td class="py-3 text-gray-600 font-mono text-sm">{{ order.id }}</td>
              <td class="py-3 font-medium">{{ order.customer }}</td>
              <td class="py-3 text-gray-600">{{ order.items }} item{{ order.items !== 1 ? 's' : '' }}</td>
              <td class="py-3 font-bold">L{{ order.total.toLocaleString() }}</td>
              <td class="py-3">
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-sm font-medium',
                    order.status === 'Pendiente'  ? 'bg-yellow-100 text-yellow-800' :
                    order.status === 'Confirmado' ? 'bg-green-100 text-green-800'  :
                    order.status === 'Enviado'    ? 'bg-blue-100 text-blue-800'    :
                    'bg-gray-100 text-gray-800'
                  ]"
                >
                  {{ order.status }}
                </span>
              </td>
              <td class="py-3">
                <button class="text-blue-600 hover:underline text-sm font-medium">
                  Ver
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </main>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const { products } = useProducts()
const totalProducts = computed(() => products.value.length)

const recentOrders = ref([
  { id: 'ORD-001', customer: 'María López',  items: 2, total: 1700, status: 'Pendiente'  },
  { id: 'ORD-002', customer: 'Juan Pérez',   items: 1, total: 850,  status: 'Confirmado' },
  { id: 'ORD-003', customer: 'Ana García',   items: 3, total: 2150, status: 'Enviado'    }
])

useSeoMeta({
  title: 'Panel Admin - Ferans Perfumery',
  description: 'Panel de administración de Ferans Perfumery'
})
</script>
