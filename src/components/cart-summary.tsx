"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useCart } from "../contexts/cart-context"
import Link from "next/link"

interface CartSummaryProps {
  showCheckoutButton?: boolean
}

export function CartSummary({ showCheckoutButton = true }: CartSummaryProps) {
  const { cart } = useCart()

  const shipping = cart.total > 50 ? 0 : 9.99
  const tax = cart.total * 0.1 // 10% tax
  const finalTotal = cart.total + shipping + tax

  if (cart.items.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Tu carrito está vacío</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumen del pedido</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal ({cart.itemCount} productos)</span>
            <span>${cart.total.toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span>Envío</span>
            <span>{shipping === 0 ? "Gratis" : `$${shipping.toFixed(2)}`}</span>
          </div>

          <div className="flex justify-between">
            <span>Impuestos</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          {cart.total > 50 && (
            <div className="text-sm text-green-600 font-medium">¡Envío gratis por compras superiores a $50!</div>
          )}
        </div>

        <Separator />

        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>${finalTotal.toFixed(2)}</span>
        </div>
      </CardContent>

      {showCheckoutButton && (
        <CardFooter>
          <Link href="/checkout" className="w-full">
            <Button className="w-full" size="lg">
              Proceder al checkout
            </Button>
          </Link>
        </CardFooter>
      )}
    </Card>
  )
}
