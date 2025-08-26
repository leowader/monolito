"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CartDrawer } from "./cart-drawer"
import { Search, Menu, User, Heart } from "lucide-react"
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/products?q=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">ME</span>
            </div>
            <span className="font-bold text-xl">MonolithStore</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Inicio
            </Link>
            <Link href="/products" className="text-sm font-medium hover:text-primary transition-colors">
              Productos
            </Link>
            <Link
              href="/products?category=electronics"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Electrónicos
            </Link>
            <Link
              href="/products?category=clothing"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Ropa
            </Link>
            <Link href="/products?category=home" className="text-sm font-medium hover:text-primary transition-colors">
              Hogar
            </Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center space-x-2 flex-1 max-w-sm mx-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </form>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Heart className="h-4 w-4" />
            </Button>
            <CartDrawer />
          </div>

          {/* Mobile Menu */}
          <div className="flex md:hidden items-center space-x-2">
            <CartDrawer />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <div className="flex flex-col space-y-6 mt-6">
                  <form onSubmit={handleSearch} className="flex items-center space-x-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Buscar productos..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </form>

                  <nav className="flex flex-col space-y-4">
                    <Link href="/" className="text-lg font-medium hover:text-primary transition-colors">
                      Inicio
                    </Link>
                    <Link href="/products" className="text-lg font-medium hover:text-primary transition-colors">
                      Productos
                    </Link>
                    <Link
                      href="/products?category=electronics"
                      className="text-lg font-medium hover:text-primary transition-colors"
                    >
                      Electrónicos
                    </Link>
                    <Link
                      href="/products?category=clothing"
                      className="text-lg font-medium hover:text-primary transition-colors"
                    >
                      Ropa
                    </Link>
                    <Link
                      href="/products?category=home"
                      className="text-lg font-medium hover:text-primary transition-colors"
                    >
                      Hogar
                    </Link>
                  </nav>

                  <div className="flex flex-col space-y-2 pt-4 border-t">
                    <Button variant="outline" className="justify-start bg-transparent">
                      <User className="h-4 w-4 mr-2" />
                      Mi cuenta
                    </Button>
                    <Button variant="outline" className="justify-start bg-transparent">
                      <Heart className="h-4 w-4 mr-2" />
                      Lista de deseos
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
