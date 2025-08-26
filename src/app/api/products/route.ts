import { NextResponse } from "next/server"
import { mockProducts, searchProducts, getProductsByCategory, getFeaturedProducts } from "@/lib/products"
import type { ApiResponse, Product } from "@/types/ecommerce"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const category = searchParams.get("category")
    const featured = searchParams.get("featured")

    let products: Product[] = mockProducts

    if (query) {
      products = searchProducts(query)
    } else if (category) {
      products = getProductsByCategory(category)
    } else if (featured === "true") {
      products = getFeaturedProducts()
    }

    const response: ApiResponse<Product[]> = {
      success: true,
      data: products,
    }

    return NextResponse.json(response)
  } catch (error) {
    const response: ApiResponse<Product[]> = {
      success: false,
      error: "Error fetching products",
    }
    return NextResponse.json(response, { status: 500 })
  }
}
