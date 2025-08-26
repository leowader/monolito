"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"

interface ProductFiltersProps {
  onSearch: (query: string) => void
  onCategoryFilter: (category: string) => void
  onPriceFilter: (minPrice: number, maxPrice: number) => void
  onClearFilters: () => void
  activeFilters: {
    search: string
    category: string
    minPrice: number
    maxPrice: number
  }
}

const categories = [
  { value: "electronics", label: "Electrónicos" },
  { value: "clothing", label: "Ropa" },
  { value: "home", label: "Hogar" },
]

export function ProductFilters({
  onSearch,
  onCategoryFilter,
  onPriceFilter,
  onClearFilters,
  activeFilters,
}: ProductFiltersProps) {
  const [searchQuery, setSearchQuery] = useState(activeFilters.search)
  const [minPrice, setMinPrice] = useState(activeFilters.minPrice.toString())
  const [maxPrice, setMaxPrice] = useState(activeFilters.maxPrice.toString())

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const handlePriceFilter = () => {
    const min = Number.parseFloat(minPrice) || 0
    const max = Number.parseFloat(maxPrice) || Number.POSITIVE_INFINITY
    onPriceFilter(min, max)
  }

  const hasActiveFilters =
    activeFilters.search ||
    activeFilters.category ||
    activeFilters.minPrice > 0 ||
    activeFilters.maxPrice < Number.POSITIVE_INFINITY

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Filtros
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Búsqueda */}
        <div className="space-y-2">
          <Label htmlFor="search">Buscar productos</Label>
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              id="search"
              placeholder="Buscar por nombre, descripción..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button type="submit" size="icon">
              <Search className="h-4 w-4" />
            </Button>
          </form>
        </div>

        {/* Categoría */}
        <div className="space-y-2">
          <Label>Categoría</Label>
          <Select value={activeFilters.category} onValueChange={onCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar categoría" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Rango de precios */}
        <div className="space-y-2">
          <Label>Rango de precios</Label>
          <div className="flex gap-2">
            <Input placeholder="Min" type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
            <Input placeholder="Max" type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          </div>
          <Button onClick={handlePriceFilter} variant="outline" size="sm" className="w-full bg-transparent">
            Aplicar rango
          </Button>
        </div>

        {/* Filtros activos */}
        {hasActiveFilters && (
          <div className="space-y-2">
            <Label>Filtros activos</Label>
            <div className="flex flex-wrap gap-2">
              {activeFilters.search && <Badge variant="secondary">Búsqueda: {activeFilters.search}</Badge>}
              {activeFilters.category && (
                <Badge variant="secondary">{categories.find((c) => c.value === activeFilters.category)?.label}</Badge>
              )}
              {(activeFilters.minPrice > 0 || activeFilters.maxPrice < Number.POSITIVE_INFINITY) && (
                <Badge variant="secondary">
                  ${activeFilters.minPrice} - $
                  {activeFilters.maxPrice === Number.POSITIVE_INFINITY ? "∞" : activeFilters.maxPrice}
                </Badge>
              )}
            </div>
            <Button onClick={onClearFilters} variant="outline" size="sm" className="w-full bg-transparent">
              <X className="h-4 w-4 mr-2" />
              Limpiar filtros
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
