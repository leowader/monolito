import { NextResponse } from "next/server"
import { getProductById } from "@/lib/products"
import type { ApiResponse, Product } from "@/types/ecommerce"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const product = getProductById(params.id)

    if (!product) {
      const response: ApiResponse<Product> = {
        success: false,
        error: "Product not found",
      }
      return NextResponse.json(response, { status: 404 })
    }

    const response: ApiResponse<Product> = {
      success: true,
      data: product,
    }

    return NextResponse.json(response)
  } catch (error) {
    const response: ApiResponse<Product> = {
      success: false,
      error: "Error fetching product",
    }
    return NextResponse.json(response, { status: 500 })
  }
}
