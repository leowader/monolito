import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ShoppingBag, Truck, Shield } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Descubre productos
                <span className="text-primary block">increíbles</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                Encuentra todo lo que necesitas en nuestra tienda online. Calidad garantizada, precios competitivos y
                envío rápido.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" className="w-full sm:w-auto">
                  Ver productos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/products?featured=true">
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  Productos destacados
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Amplio catálogo</p>
                  <p className="text-xs text-muted-foreground">Miles de productos</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Envío gratis</p>
                  <p className="text-xs text-muted-foreground">En compras +$50</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Compra segura</p>
                  <p className="text-xs text-muted-foreground">100% protegida</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-square relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20">
              <div className="absolute inset-0 bg-[url('https://www.solbyte.com/wp-content/uploads/2024/12/tienda-online-1.jpg')] bg-cover bg-center opacity-80"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"></div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 bg-card border rounded-lg p-4 shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <div>
                  <p className="text-xs font-medium">Pedido confirmado</p>
                  <p className="text-xs text-muted-foreground">Laptop Gaming Pro</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-card border rounded-lg p-4 shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Truck className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-xs font-medium">Envío gratis</p>
                  <p className="text-xs text-muted-foreground">En 24-48h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
