import { NextResponse } from "next/server"
import type { ApiResponse, Order, CustomerInfo, CartItem } from "@/types/ecommerce"

// Simulación de base de datos de pedidos
const orders: Order[] = []

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customerInfo, items, total }: { customerInfo: CustomerInfo; items: CartItem[]; total: number } = body

    // Validar datos requeridos
    if (!customerInfo || !items || items.length === 0 || !total) {
      const response: ApiResponse<Order> = {
        success: false,
        error: "Datos del pedido incompletos",
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Crear nuevo pedido
    const newOrder: Order = {
      id: `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      items,
      total,
      customerInfo,
      status: "pending",
      createdAt: new Date(),
    }

    // Simular guardado en base de datos
    orders.push(newOrder)

    // Simular procesamiento del pedido
    setTimeout(() => {
      const orderIndex = orders.findIndex((o) => o.id === newOrder.id)
      if (orderIndex !== -1) {
        orders[orderIndex].status = "processing"
      }
    }, 2000)

    const response: ApiResponse<Order> = {
      success: true,
      data: newOrder,
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    console.error("Error creating order:", error)
    const response: ApiResponse<Order> = {
      success: false,
      error: "Error al procesar el pedido",
    }
    return NextResponse.json(response, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get("id")

    if (orderId) {
      const order = orders.find((o) => o.id === orderId)
      if (!order) {
        const response: ApiResponse<Order> = {
          success: false,
          error: "Pedido no encontrado",
        }
        return NextResponse.json(response, { status: 404 })
      }

      const response: ApiResponse<Order> = {
        success: true,
        data: order,
      }
      return NextResponse.json(response)
    }

    // Devolver todos los pedidos (en una app real, esto estaría protegido)
    const response: ApiResponse<Order[]> = {
      success: true,
      data: orders,
    }
    return NextResponse.json(response)
  } catch (error) {
    const response: ApiResponse<Order[]> = {
      success: false,
      error: "Error al obtener pedidos",
    }
    return NextResponse.json(response, { status: 500 })
  }
}
