"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Minus } from "lucide-react"
import type { CartItem as CartItemType } from "@/types/ecommerce"
import { useCart } from "../contexts/cart-context"

interface CartItemProps {
  item: CartItemType
  showQuantityControls?: boolean
}

export function CartItem({ item, showQuantityControls = true }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(item.id)
    } else {
      updateQuantity(item.id, newQuantity)
    }
  }

  const incrementQuantity = () => {
    handleQuantityChange(item.quantity + 1)
  }

  const decrementQuantity = () => {
    handleQuantityChange(item.quantity - 1)
  }

  const handleRemove = () => {
    removeItem(item.id)
  }

  return (
    <div className="flex gap-4 py-4 border-b last:border-b-0">
      <div className="relative w-16 h-16 flex-shrink-0">
        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover rounded-md" />
      </div>

      <div className="flex-1 space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
          <Button variant="ghost" size="icon" onClick={handleRemove} className="h-8 w-8 text-destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-semibold text-primary">${item.price.toFixed(2)}</span>

          {showQuantityControls && (
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={decrementQuantity} className="h-8 w-8 bg-transparent">
                <Minus className="h-3 w-3" />
              </Button>
              <Input
                type="number"
                value={item.quantity}
                onChange={(e) => handleQuantityChange(Number.parseInt(e.target.value) || 1)}
                className="w-16 h-8 text-center"
                min="1"
              />
              <Button variant="outline" size="icon" onClick={incrementQuantity} className="h-8 w-8 bg-transparent">
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-muted-foreground">Cantidad: {item.quantity}</span>
          <span className="font-semibold">Subtotal: ${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
