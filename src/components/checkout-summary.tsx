"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useCart } from "../contexts/cart-context"
import Image from "next/image"

export function CheckoutSummary() {
  const { cart } = useCart()

  const shipping = cart.total > 50 ? 0 : 9.99
  const tax = cart.total * 0.1 // 10% tax
  const finalTotal = cart.total + shipping + tax

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Resumen del pedido</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Order Items */}
        <div className="space-y-3">
          {cart.items.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover rounded-md"
                />
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {item.quantity}
                </Badge>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  ${item.price.toFixed(2)} × {item.quantity}
                </p>
              </div>
              <span className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <Separator />

        {/* Order Totals */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal ({cart.itemCount} productos)</span>
            <span>${cart.total.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Envío</span>
            <span>{shipping === 0 ? "Gratis" : `$${shipping.toFixed(2)}`}</span>
          </div>

          <div className="flex justify-between text-sm">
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

        <div className="text-xs text-muted-foreground">
          Los precios incluyen todos los impuestos aplicables. El total final se calculará al completar el pedido.
        </div>
      </CardContent>
    </Card>
  )
}
