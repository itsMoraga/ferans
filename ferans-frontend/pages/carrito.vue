<template>
  <div class="min-h-screen bg-gray-50">

    <!-- 1. Navbar -->
    <Navbar />

    <!-- 2. Main Content -->
    <main class="container mx-auto px-4 py-8">

      <!-- A. Título -->
      <h1 class="text-4xl font-bold mb-8">Carrito de Compras</h1>

      <!-- B. Layout con items -->
      <div v-if="cartItems.length > 0" class="grid md:grid-cols-3 gap-8">

        <!-- Columna izquierda: Items -->
        <div class="md:col-span-2 space-y-4">
          <div
            v-for="item in cartItems"
            :key="item.id"
            class="bg-white p-4 rounded-lg shadow flex gap-4"
          >
            <!-- Imagen -->
            <img
              :src="item.image"
              :alt="item.name"
              class="w-24 h-24 object-cover rounded"
            />

            <!-- Info -->
            <div class="flex-1">
              <p class="font-bold text-gray-800">{{ item.name }}</p>
              <p class="text-gray-500 text-sm">{{ item.category }}</p>
              <p class="text-pink-600 font-bold mt-2">L{{ item.price.toLocaleString() }}</p>
            </div>

            <!-- Controles -->
            <div class="flex flex-col justify-between items-end">
              <!-- Eliminar -->
              <button
                class="text-red-500 hover:text-red-700 transition-colors duration-200 text-xl"
                title="Eliminar producto"
                @click="removeItem(item.id)"
              >
                🗑️
              </button>

              <!-- Cantidad -->
              <div class="flex items-center gap-2">
                <button
                  class="border px-2 py-1 rounded hover:bg-gray-100 transition-colors duration-200 font-bold"
                  @click="decreaseQuantity(item)"
                >
                  −
                </button>
                <span class="px-3 font-medium">{{ item.quantity }}</span>
                <button
                  class="border px-2 py-1 rounded hover:bg-gray-100 transition-colors duration-200 font-bold"
                  @click="item.quantity++"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Columna derecha: Resumen -->
        <div class="bg-white p-6 rounded-lg shadow h-fit">
          <h2 class="text-2xl font-bold mb-4">Resumen</h2>

          <!-- Cálculos -->
          <div class="space-y-3 mb-4">
            <div class="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>L{{ subtotal.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Envío</span>
              <span>L100</span>
            </div>
            <div class="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span class="text-pink-600">L{{ total.toLocaleString() }}</span>
            </div>
          </div>

          <!-- Botones -->
          <div class="space-y-2 mt-6">
            <button
              class="w-full bg-pink-600 text-white py-3 rounded-lg font-bold hover:bg-pink-700 transition-colors duration-200"
              @click="handleCheckout"
            >
              Proceder al Pago
            </button>

            <a
              :href="whatsappCheckout"
              target="_blank"
              class="w-full bg-green-500 text-white py-3 rounded-lg font-bold text-center hover:bg-green-600 transition-colors duration-200 block"
            >
              💬 Pedir por WhatsApp
            </a>
          </div>
        </div>

      </div>

      <!-- C. Carrito vacío -->
      <div v-else class="text-center py-12">
        <p class="text-xl text-gray-500 mb-4">Tu carrito está vacío</p>
        <NuxtLink to="/productos" class="text-pink-600 hover:underline font-medium">
          Ver productos
        </NuxtLink>
      </div>

    </main>

    <!-- 3. Footer -->
    <Footer />

  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

interface CartItem {
  id: number
  name: string
  category: string
  price: number
  quantity: number
  image: string
}

const cartItems = ref<CartItem[]>([
  {
    id: 1,
    name: 'Chanel No. 5',
    category: 'Perfumes',
    price: 850,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&auto=format&fit=crop'
  },
  {
    id: 5,
    name: 'Bolso de Cuero Premium',
    category: 'Bolsos',
    price: 1200,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop'
  }
])

const subtotal = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

const total = computed(() => subtotal.value + 100)

const removeItem = (id: number) => {
  const index = cartItems.value.findIndex(item => item.id === id)
  if (index !== -1) cartItems.value.splice(index, 1)
}

const decreaseQuantity = (item: CartItem) => {
  if (item.quantity > 1) item.quantity--
  else removeItem(item.id)
}

const whatsappCheckout = computed(() => {
  const lines = cartItems.value
    .map((item, i) => `${i + 1}. ${item.name} x${item.quantity} - L${(item.price * item.quantity).toLocaleString()}`)
    .join('\n')

  const message =
    `*Nuevo Pedido - Ferans Perfumery*\n\n` +
    `${lines}\n\n` +
    `*Subtotal:* L${subtotal.value.toLocaleString()}\n` +
    `*Envío:* L100\n` +
    `*Total:* L${total.value.toLocaleString()}`

  return `https://wa.me/50498765432?text=${encodeURIComponent(message)}`
})

const handleCheckout = () => {
  alert('Próximamente: integración con pasarela de pago.')
}

useSeoMeta({
  title: 'Carrito - Ferans Perfumery',
  description: 'Revisa y confirma tu pedido en Ferans Perfumery'
})
</script>
