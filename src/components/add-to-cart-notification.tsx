"use client"

import { useEffect, useState } from "react"
import { CheckCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import type { Product } from "@/types/ecommerce"

interface AddToCartNotificationProps {
  product: Product | null
  isVisible: boolean
  onClose: () => void
}

export function AddToCartNotification({ product, isVisible, onClose }: AddToCartNotificationProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (isVisible && product) {
      setShow(true)
      const timer = setTimeout(() => {
        setShow(false)
        setTimeout(onClose, 300) // Wait for animation to complete
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [isVisible, product, onClose])

  if (!product || !isVisible) return null

  return (
    <div
      className={`fixed top-4 right-4 z-50 transition-all duration-300 ${
        show ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
    >
      <Card className="w-80 shadow-lg border-green-200 bg-green-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-green-800">¡Agregado al carrito!</p>

              <div className="flex items-center gap-2 mt-2">
                <div className="relative w-10 h-10 flex-shrink-0">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-green-700 truncate">{product.name}</p>
                  <p className="text-xs font-semibold text-green-800">${product.price.toFixed(2)}</p>
                </div>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setShow(false)
                setTimeout(onClose, 300)
              }}
              className="h-6 w-6 text-green-600 hover:text-green-800"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
