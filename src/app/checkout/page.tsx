"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckoutForm } from "@/components/checkout-form"
import { CheckoutSummary } from "@/components/checkout-summary"
import { useCart } from "../../contexts/cart-context"
import type { CustomerInfo } from "@/types/ecommerce"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ShoppingCart } from "lucide-react"

export default function CheckoutPage() {
  const { cart, clearCart } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  // Redirect if cart is empty
  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
              <ShoppingCart className="h-8 w-8 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold">Tu carrito está vacío</h1>
            <p className="text-muted-foreground">
              Necesitas agregar algunos productos a tu carrito antes de proceder al checkout.
            </p>
            <Link href="/products">
              <Button size="lg">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Continuar comprando
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleSubmit = async (customerInfo: CustomerInfo) => {
    setLoading(true)

    try {
      const shipping = cart.total > 50 ? 0 : 9.99
      const tax = cart.total * 0.1
      const finalTotal = cart.total + shipping + tax

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerInfo,
          items: cart.items,
          total: finalTotal,
        }),
      })

      const data = await response.json()

      if (data.success) {
        // Clear cart and redirect to success page
        clearCart()
        router.push(`/checkout/success?orderId=${data.data.id}`)
      } else {
        alert(`Error al procesar el pedido: ${data.error}`)
      }
    } catch (error) {
      console.error("Error submitting order:", error)
      alert("Error al procesar el pedido. Por favor, inténtalo de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold">Checkout</h1>
                <p className="text-muted-foreground mt-1">
                  Completa tu pedido de {cart.itemCount} producto{cart.itemCount !== 1 ? "s" : ""}
                </p>
              </div>
              <Link href="/cart">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Volver al carrito
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2">
                <CheckoutForm onSubmit={handleSubmit} loading={loading} />
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <CheckoutSummary />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
