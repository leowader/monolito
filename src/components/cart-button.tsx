"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"
import { useCart } from "../contexts/cart-context"

interface CartButtonProps {
  onClick?: () => void
}

export function CartButton({ onClick }: CartButtonProps) {
  const { cart } = useCart()

  return (
    <Button variant="outline" size="icon" className="relative bg-transparent" onClick={onClick}>
      <ShoppingCart className="h-4 w-4" />
      {cart.itemCount > 0 && (
        <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
          {cart.itemCount > 99 ? "99+" : cart.itemCount}
        </Badge>
      )}
    </Button>
  )
}
