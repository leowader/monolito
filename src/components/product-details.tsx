"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Heart, Share2, Star, Minus, Plus, Truck, Shield, RotateCcw } from "lucide-react"
import type { Product } from "@/types/ecommerce"
import { useCart } from "../contexts/cart-context"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem(product, quantity)
  }

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  // Simulamos múltiples imágenes del producto
  const productImages = [product.image, product.image, product.image]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Galería de imágenes */}
      <div className="space-y-4">
        <div className="aspect-square relative overflow-hidden rounded-lg border">
          <Image
            src={productImages[selectedImage] || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover"
          />
          {product.featured && (
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Destacado</Badge>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {productImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`aspect-square relative overflow-hidden rounded border-2 transition-colors ${
                selectedImage === index ? "border-primary" : "border-border"
              }`}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${product.name} ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Información del producto */}
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{product.category}</Badge>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
              ))}
              <span className="text-sm text-muted-foreground ml-1">(4.5) 128 reseñas</span>
            </div>
          </div>

          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-muted-foreground mt-2">{product.description}</p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
          <Badge variant={product.stock > 10 ? "default" : "destructive"}>
            {product.stock > 0 ? `${product.stock} disponibles` : "Sin stock"}
          </Badge>
        </div>

        <Separator />

        {/* Selector de cantidad y botones */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="font-medium">Cantidad:</span>
            <div className="flex items-center border rounded-md">
              <Button variant="ghost" size="icon" onClick={decrementQuantity} disabled={quantity <= 1}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4 py-2 font-medium">{quantity}</span>
              <Button variant="ghost" size="icon" onClick={incrementQuantity} disabled={quantity >= product.stock}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleAddToCart} disabled={product.stock === 0} className="flex-1" size="lg">
              <ShoppingCart className="h-5 w-5 mr-2" />
              {product.stock === 0 ? "Sin stock" : "Agregar al carrito"}
            </Button>
            <Button variant="outline" size="lg">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <Separator />

        {/* Información adicional */}
        <div className="space-y-4">
          <h3 className="font-semibold">Información de envío y devoluciones</h3>
          <div className="grid gap-3">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Envío gratis</p>
                <p className="text-sm text-muted-foreground">En pedidos superiores a $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Devoluciones gratuitas</p>
                <p className="text-sm text-muted-foreground">30 días para devolver</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Garantía</p>
                <p className="text-sm text-muted-foreground">2 años de garantía del fabricante</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
