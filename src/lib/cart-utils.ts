import type { Cart, CartItem, Product } from "@/types/ecommerce"

export const calculateCartTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}

export const calculateItemCount = (items: CartItem[]): number => {
  return items.reduce((count, item) => count + item.quantity, 0)
}

export const addToCart = (cart: Cart, product: Product, quantity = 1): Cart => {
  const existingItem = cart.items.find((item) => item.productId === product.id)

  let updatedItems: CartItem[]

  if (existingItem) {
    updatedItems = cart.items.map((item) =>
      item.productId === product.id ? { ...item, quantity: item.quantity + quantity } : item,
    )
  } else {
    const newItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    }
    updatedItems = [...cart.items, newItem]
  }

  return {
    items: updatedItems,
    total: calculateCartTotal(updatedItems),
    itemCount: calculateItemCount(updatedItems),
  }
}

export const removeFromCart = (cart: Cart, itemId: string): Cart => {
  const updatedItems = cart.items.filter((item) => item.id !== itemId)

  return {
    items: updatedItems,
    total: calculateCartTotal(updatedItems),
    itemCount: calculateItemCount(updatedItems),
  }
}

export const updateCartItemQuantity = (cart: Cart, itemId: string, quantity: number): Cart => {
  if (quantity <= 0) {
    return removeFromCart(cart, itemId)
  }

  const updatedItems = cart.items.map((item) => (item.id === itemId ? { ...item, quantity } : item))

  return {
    items: updatedItems,
    total: calculateCartTotal(updatedItems),
    itemCount: calculateItemCount(updatedItems),
  }
}

export const clearCart = (): Cart => {
  return {
    items: [],
    total: 0,
    itemCount: 0,
  }
}
