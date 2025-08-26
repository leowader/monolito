import type { Product } from "@/types/ecommerce"

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Laptop Gaming Pro",
    description:
      "Laptop de alto rendimiento para gaming y trabajo profesional. Procesador Intel i7, 16GB RAM, RTX 4060.",
    price: 1299.99,
    image: "https://m.media-amazon.com/images/I/819eEa12qOL.jpg",
    category: "electronics",
    stock: 15,
    featured: true,
  },
  {
    id: "2",
    name: "Smartphone Ultra",
    description: "Smartphone de última generación con cámara de 108MP, 5G y batería de larga duración.",
    price: 899.99,
    image: "https://www.losdistribuidores.com/wp-content/uploads/2024/02/samsung-galaxy-s24-ultra-gris.webp",
    category: "electronics",
    stock: 25,
    featured: true,
  },
  {
    id: "3",
    name: "Auriculares Inalámbricos",
    description: "Auriculares con cancelación de ruido activa y sonido de alta fidelidad.",
    price: 199.99,
    image: "https://carulla.vtexassets.com/arquivos/ids/17534442/audifonos-inalambricos-para-iphone-airpods-pro-3-generacion.jpg?v=638616720659630000",
    category: "electronics",
    stock: 50,
    featured: false,
  },
  {
    id: "4",
    name: "Camiseta Premium",
    description: "Camiseta de algodón orgánico, corte moderno y colores vibrantes.",
    price: 29.99,
    image: "https://whitmanstore.com.co/cdn/shop/files/CamisetaHPremiumUnicolorNegro1.jpg?v=1751058725",
    category: "clothing",
    stock: 100,
    featured: false,
  },
  {
    id: "5",
    name: "Zapatillas Deportivas",
    description: "Zapatillas de running con tecnología de amortiguación avanzada.",
    price: 129.99,
    image: "https://www.sportline.com.co/media/catalog/product/f/b/fb2208-003_phsrh000-1000.png?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:&format=jpeg",
    category: "clothing",
    stock: 30,
    featured: true,
  },
  {
    id: "6",
    name: "Cafetera Espresso",
    description: "Cafetera automática para espresso perfecto en casa.",
    price: 299.99,
    image: "https://lagobo.vteximg.com.br/arquivos/ids/180757-1000-1000/Cafetera-Oster-Espresso-y-Cappuccino-4-Tazas-BVSTEM3300-Negro_9.png?v=638689220867270000",
    category: "home",
    stock: 20,
    featured: false,
  },
]

export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find((product) => product.id === id)
}

export const getProductsByCategory = (category: string): Product[] => {
  return mockProducts.filter((product) => product.category === category)
}

export const getFeaturedProducts = (): Product[] => {
  return mockProducts.filter((product) => product.featured)
}

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase()
  return mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery),
  )
}
