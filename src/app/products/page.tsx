"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { ProductFilters } from "@/components/product-filters"
import { AddToCartNotification } from "@/components/add-to-cart-notification"
import { useCartNotification } from "@/hooks/use-cart-notification"
import type { Product } from "@/types/ecommerce"

function ProductsContent() {
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    search: searchParams.get("q") || "",
    category: searchParams.get("category") || "",
    minPrice: 0,
    maxPrice: Number.POSITIVE_INFINITY,
  })

  const { notification, showNotification, hideNotification } = useCartNotification()

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        if (filters.search) params.append("q", filters.search)
        if (filters.category) params.append("category", filters.category)

        const response = await fetch(`/api/products?${params.toString()}`)
        const data = await response.json()

        if (data.success) {
          let filteredProducts = data.data

          // Apply price filter
          if (filters.minPrice > 0 || filters.maxPrice < Number.POSITIVE_INFINITY) {
            filteredProducts = filteredProducts.filter(
              (product: Product) => product.price >= filters.minPrice && product.price <= filters.maxPrice,
            )
          }

          setProducts(filteredProducts)
        }
      } catch (error) {
        console.error("Error fetching products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [filters])

  const handleSearch = (query: string) => {
    setFilters((prev) => ({ ...prev, search: query }))
  }

  const handleCategoryFilter = (category: string) => {
    setFilters((prev) => ({ ...prev, category }))
  }

  const handlePriceFilter = (minPrice: number, maxPrice: number) => {
    setFilters((prev) => ({ ...prev, minPrice, maxPrice }))
  }

  const handleClearFilters = () => {
    setFilters({
      search: "",
      category: "",
      minPrice: 0,
      maxPrice: Number.POSITIVE_INFINITY,
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold mb-4">Cargando productos...</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-square bg-muted rounded-lg mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                    <div className="h-6 bg-muted rounded w-1/4"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Productos</h1>
            <p className="text-muted-foreground">Descubre nuestra amplia selección de productos de alta calidad</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <ProductFilters
                  onSearch={handleSearch}
                  onCategoryFilter={handleCategoryFilter}
                  onPriceFilter={handlePriceFilter}
                  onClearFilters={handleClearFilters}
                  activeFilters={filters}
                />
              </div>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <ProductGrid products={products} />
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <AddToCartNotification
        product={notification.product}
        isVisible={notification.isVisible}
        onClose={hideNotification}
      />
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsContent />
    </Suspense>
  )
}
