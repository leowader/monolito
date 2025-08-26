"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Laptop, Shirt, Home } from "lucide-react"

const categories = [
  {
    id: "electronics",
    name: "Electrónicos",
    icon: Laptop,
    count: 3,
    color: "bg-blue-500",
  },
  {
    id: "clothing",
    name: "Ropa",
    icon: Shirt,
    count: 2,
    color: "bg-green-500",
  },
  {
    id: "home",
    name: "Hogar",
    icon: Home,
    count: 1,
    color: "bg-orange-500",
  },
]

export function CategoryNav() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Categorías</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {categories.map((category) => {
          const IconComponent = category.icon
          return (
            <Link key={category.id} href={`/products?category=${category.id}`}>
              <Button
                variant="outline"
                className="w-full h-auto p-6 flex flex-col items-center gap-3 hover:shadow-md transition-shadow bg-transparent"
              >
                <div className={`p-3 rounded-full ${category.color} text-white`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <h3 className="font-medium">{category.name} </h3>
                  <Badge variant="secondary" className="mt-1">
                    {category.count} productos
                  </Badge>
                </div>
              </Button>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
