"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CartButton } from "./cart-button"
import { CartItem } from "./cart-item"
import { useCart } from "../contexts/cart-context"
import Link from "next/link"

export function CartDrawer() {
  const [open, setOpen] = useState(false)
  const { cart, clearCart } = useCart()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <CartButton />
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Carrito de compras ({cart.itemCount})</SheetTitle>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="text-muted-foreground">
              <p className="text-lg">Tu carrito está vacío</p>
              <p className="text-sm">Agrega algunos productos para comenzar</p>
            </div>
            <Link href="/products">
              <Button onClick={() => setOpen(false)}>Ver productos</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {cart.items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </ScrollArea>

            <div className="space-y-4 pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total: ${cart.total.toFixed(2)}</span>
                <Button variant="outline" size="sm" onClick={clearCart}>
                  Vaciar carrito
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link href="/cart" className="w-full">
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => setOpen(false)}>
                    Ver carrito
                  </Button>
                </Link>
                <Link href="/checkout" className="w-full">
                  <Button className="w-full" onClick={() => setOpen(false)}>
                    Checkout
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
