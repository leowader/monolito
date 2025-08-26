"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductDetails } from "@/components/product-details"
import { ProductGrid } from "@/components/product-grid"
import { AddToCartNotification } from "@/components/add-to-cart-notification"
import { useCartNotification } from "@/hooks/use-cart-notification"
import type { Product } from "@/types/ecommerce"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function ProductPage() {
  const params = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { notification, showNotification, hideNotification } = useCartNotification()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${params.id}`)
        const data = await response.json()

        if (data.success) {
          setProduct(data.data)

          // Fetch related products from the same category
          const relatedResponse = await fetch(`/api/products?category=${data.data.category}`)
          const relatedData = await relatedResponse.json()

          if (relatedData.success) {
            // Filter out the current product and limit to 4 related products
            const filtered = relatedData.data.filter((p: Product) => p.id !== data.data.id).slice(0, 4)
            setRelatedProducts(filtered)
          }
        } else {
          setError(data.error || "Producto no encontrado")
        }
      } catch (error) {
        console.error("Error fetching product:", error)
        setError("Error al cargar el producto")
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchProduct()
    }
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-muted rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
                <div className="h-6 bg-muted rounded w-1/4"></div>
                <div className="h-12 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Link href="/products">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver a productos
              </Button>
            </Link>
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
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary">
              Productos
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          {/* Back Button */}
          <div className="mb-6">
            <Link href="/products">
              <Button variant="outline" className="bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver a productos
              </Button>
            </Link>
          </div>

          {/* Product Details */}
          <ProductDetails product={product} />

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-16">
              <ProductGrid products={relatedProducts} title="Productos relacionados" />
            </section>
          )}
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
