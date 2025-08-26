export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  featured?: boolean
}

export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  image: string
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  customerInfo: CustomerInfo
  status: "pending" | "processing" | "shipped" | "delivered"
  createdAt: Date
}

export interface CustomerInfo {
  name: string
  email: string
  address: string
  city: string
  zipCode: string
  phone: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}
