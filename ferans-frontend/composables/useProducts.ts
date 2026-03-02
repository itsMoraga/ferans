// =============================================
// Tipos TypeScript
// =============================================

export interface Product {
  id: number
  name: string
  category: 'Perfumes' | 'Ropa Hombre' | 'Ropa Mujer' | 'Bolsos' | 'Accesorios'
  gender: 'Hombre' | 'Mujer' | 'Unisex'
  price: number
  stock: number
  image: string
  description: string
  featured: boolean
}

export interface Category {
  name: string
  icon: string
  count: number
}

// =============================================
// Datos mock
// =============================================

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Chanel No. 5',
    category: 'Perfumes',
    gender: 'Mujer',
    price: 850,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&auto=format&fit=crop',
    description: 'El perfume más icónico del mundo. Floral aldehídico con notas de jazmín, rosa y sándalo. Un clásico atemporal de la alta perfumería francesa.',
    featured: true
  },
  {
    id: 2,
    name: 'Dior Sauvage',
    category: 'Perfumes',
    gender: 'Hombre',
    price: 920,
    stock: 9,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop',
    description: 'Fragancia fresca y audaz inspirada en los amplios espacios de tierras salvajes. Notas de bergamota, pimienta y ambroxán.',
    featured: true
  },
  {
    id: 3,
    name: 'Camisa Polo Blanca',
    category: 'Ropa Hombre',
    gender: 'Hombre',
    price: 350,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&auto=format&fit=crop',
    description: 'Camisa polo 100% algodón piqué con corte slim fit. Perfecta para un look casual elegante en cualquier ocasión.',
    featured: false
  },
  {
    id: 4,
    name: 'Vestido Floral Elegante',
    category: 'Ropa Mujer',
    gender: 'Mujer',
    price: 650,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=600&auto=format&fit=crop',
    description: 'Vestido midi de gasa con estampado floral multicolor. Silueta envolvente ideal para eventos, cenas y ocasiones especiales.',
    featured: true
  },
  {
    id: 5,
    name: 'Bolso de Cuero Premium',
    category: 'Bolsos',
    gender: 'Mujer',
    price: 1200,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop',
    description: 'Bolso tote artesanal elaborado en cuero genuino italiano. Espacioso y resistente con cierre magnético y forro interior.',
    featured: true
  },
  {
    id: 6,
    name: 'Reloj Deportivo',
    category: 'Accesorios',
    gender: 'Unisex',
    price: 450,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop',
    description: 'Reloj deportivo multifunción resistente al agua (5 ATM). Incluye cronómetro, fecha y correa de silicona intercambiable.',
    featured: false
  },
  {
    id: 7,
    name: 'Carolina Herrera 212',
    category: 'Perfumes',
    gender: 'Mujer',
    price: 780,
    stock: 14,
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600&auto=format&fit=crop',
    description: 'Fragancia fresca y moderna con notas de magnolia blanca, sándalo y almizcle. El perfume de la mujer contemporánea de Nueva York.',
    featured: true
  },
  {
    id: 8,
    name: 'Camisa Formal Negra',
    category: 'Ropa Hombre',
    gender: 'Hombre',
    price: 420,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&auto=format&fit=crop',
    description: 'Camisa de vestir en tela de algodón con elastano. Corte regular con botones de nácar y puños dobles. Ideal para ambientes corporativos.',
    featured: false
  }
]

const CATEGORIES: Category[] = [
  { name: 'Perfumes',    icon: '🌸', count: 3 },
  { name: 'Ropa Hombre', icon: '👔', count: 2 },
  { name: 'Ropa Mujer',  icon: '👗', count: 1 },
  { name: 'Bolsos',      icon: '👜', count: 1 },
  { name: 'Accesorios',  icon: '⌚', count: 1 }
]

// =============================================
// Composable
// =============================================

/**
 * Composable para gestionar el catálogo de productos de Ferans Perfumery.
 * Proporciona los datos mock y funciones helper para filtrado y búsqueda.
 */
export const useProducts = () => {
  const products = ref<Product[]>(PRODUCTS)
  const categories = ref<Category[]>(CATEGORIES)

  /**
   * Retorna todos los productos marcados como destacados.
   */
  const getFeaturedProducts = (): Product[] =>
    products.value.filter(p => p.featured)

  /**
   * Busca y retorna un producto por su ID.
   * @param id - Identificador numérico del producto
   */
  const getProductById = (id: number): Product | undefined =>
    products.value.find(p => p.id === id)

  /**
   * Filtra y retorna los productos que pertenecen a la categoría indicada.
   * @param category - Nombre de la categoría a filtrar
   */
  const getProductsByCategory = (category: string): Product[] =>
    products.value.filter(p => p.category === category)

  /**
   * Filtra y retorna los productos por género.
   * @param gender - Género del producto ('Hombre' | 'Mujer' | 'Unisex')
   */
  const getProductsByGender = (gender: Product['gender']): Product[] =>
    products.value.filter(p => p.gender === gender || p.gender === 'Unisex')

  /**
   * Busca productos por nombre o descripción.
   * @param query - Texto a buscar (no distingue mayúsculas)
   */
  const searchProducts = (query: string): Product[] => {
    const q = query.toLowerCase().trim()
    if (!q) return products.value
    return products.value.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }

  return {
    products: readonly(products),
    categories: readonly(categories),
    getFeaturedProducts,
    getProductById,
    getProductsByCategory,
    getProductsByGender,
    searchProducts
  }
}
