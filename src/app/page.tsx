"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { CategoryNav } from "@/components/category-nav"
import { AddToCartNotification } from "@/components/add-to-cart-notification"
import { useCartNotification } from "@/hooks/use-cart-notification"

export default function HomePage() {
  const { notification, showNotification, hideNotification } = useCartNotification()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroSection />

        <section className="py-16">
          <div className="container mx-auto px-4">
            <CategoryNav />
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <FeaturedProducts />
          </div>
        </section>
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
