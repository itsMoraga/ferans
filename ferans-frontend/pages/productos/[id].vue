<template>
  <div class="min-h-screen">

    <!-- 1. Navbar -->
    <Navbar />

    <!-- 2. Main Content -->
    <main class="container mx-auto px-4 py-8">

      <!-- Mensaje si no existe -->
      <div v-if="!product" class="text-center py-12">
        <p class="text-xl text-gray-500">Producto no encontrado</p>
        <NuxtLink to="/productos" class="mt-4 inline-block text-pink-600 hover:underline">
          ← Volver al catálogo
        </NuxtLink>
      </div>

      <!-- Detalle del producto -->
      <div v-else>

        <!-- Breadcrumb -->
        <nav class="text-sm text-gray-500 mb-6">
          <NuxtLink to="/" class="hover:text-pink-600">Inicio</NuxtLink>
          <span class="mx-2">/</span>
          <NuxtLink to="/productos" class="hover:text-pink-600">Catálogo</NuxtLink>
          <span class="mx-2">/</span>
          <span class="text-gray-800">{{ product.name }}</span>
        </nav>

        <!-- Grid de 2 columnas -->
        <div class="grid md:grid-cols-2 gap-8">

          <!-- Columna izquierda: Imagen -->
          <div>
            <img
              :src="product.image"
              :alt="product.name"
              class="w-full rounded-lg shadow-lg object-cover"
            />
          </div>

          <!-- Columna derecha: Información -->
          <div>

            <!-- A. Encabezado -->
            <p class="text-sm text-gray-500 uppercase tracking-wide">{{ product.category }}</p>
            <h1 class="text-4xl font-bold mt-2 mb-4">{{ product.name }}</h1>

            <!-- B. Precio y Stock -->
            <div class="flex items-center mb-6">
              <span class="text-4xl font-bold text-pink-600">
                L{{ product.price.toLocaleString() }}
              </span>
              <span
                :class="[
                  'ml-4 text-lg font-medium',
                  product.stock > 10 ? 'text-green-600' : 'text-orange-600'
                ]"
              >
                {{ product.stock }} disponibles
              </span>
            </div>

            <!-- C. Descripción -->
            <p class="text-gray-700 mb-6 leading-relaxed">{{ product.description }}</p>

            <!-- D. Selector de cantidad -->
            <div class="mb-6">
              <label class="block font-medium mb-2 text-gray-700">Cantidad</label>
              <input
                v-model.number="quantity"
                type="number"
                min="1"
                :max="product.stock"
                class="border rounded px-3 py-2 w-24 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            <!-- E. Botones -->
            <div class="space-y-3">
              <button
                class="w-full bg-pink-600 text-white py-3 rounded-lg font-bold hover:bg-pink-700 transition-colors duration-200"
                @click="addToCart"
              >
                🛒 Agregar al Carrito
              </button>

              <a
                :href="whatsappLink"
                target="_blank"
                class="w-full bg-green-500 text-white py-3 rounded-lg font-bold text-center hover:bg-green-600 transition-colors duration-200 block"
              >
                💬 Pedir por WhatsApp
              </a>
            </div>

            <!-- F. Información adicional -->
            <div class="border-t pt-6 mt-8">
              <h3 class="font-bold mb-3 text-gray-800">Información del Producto</h3>
              <ul class="space-y-2 text-gray-600">
                <li>✓ Género: {{ product.gender }}</li>
                <li>✓ Stock disponible: {{ product.stock }} unidades</li>
                <li>✓ Envío a todo Honduras</li>
                <li>✓ Pago contra entrega disponible</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </main>

    <!-- 4. Footer -->
    <Footer />

  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const route = useRoute()
const { getProductById } = useProducts()

const productId = parseInt(route.params.id as string)
const product = getProductById(productId)

const quantity = ref(1)

const whatsappLink = computed(() => {
  if (!product) return '#'
  const message = `Hola! Me interesa:\n\n*${product.name}*\nPrecio: L${product.price}\nCantidad: ${quantity.value}\n\nTotal: L${product.price * quantity.value}`
  return `https://wa.me/50498765432?text=${encodeURIComponent(message)}`
})

const addToCart = () => {
  alert(`${quantity.value} unidad(es) de "${product?.name}" agregadas al carrito!`)
}

useSeoMeta({
  title: product ? `${product.name} - Ferans Perfumery` : 'Producto - Ferans Perfumery',
  description: product?.description ?? 'Detalle de producto en Ferans Perfumery'
})
</script>
