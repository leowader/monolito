"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import type { Cart, Product } from "@/types/ecommerce"
import { addToCart, removeFromCart, updateCartItemQuantity, clearCart } from "@/lib/cart-utils"

interface CartContextType {
  cart: Cart
  addItem: (product: Product, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

type CartAction =
  | { type: "ADD_ITEM"; product: Product; quantity?: number }
  | { type: "REMOVE_ITEM"; itemId: string }
  | { type: "UPDATE_QUANTITY"; itemId: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; cart: Cart }

const cartReducer = (state: Cart, action: CartAction): Cart => {
  switch (action.type) {
    case "ADD_ITEM":
      return addToCart(state, action.product, action.quantity)
    case "REMOVE_ITEM":
      return removeFromCart(state, action.itemId)
    case "UPDATE_QUANTITY":
      return updateCartItemQuantity(state, action.itemId, action.quantity)
    case "CLEAR_CART":
      return clearCart()
    case "LOAD_CART":
      return action.cart
    default:
      return state
  }
}

const initialCart: Cart = {
  items: [],
  total: 0,
  itemCount: 0,
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart)

  // Cargar carrito desde localStorage al inicializar
  useEffect(() => {
    const savedCart = localStorage.getItem("ecommerce-cart")
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        dispatch({ type: "LOAD_CART", cart: parsedCart })
      } catch (error) {
        console.error("Error loading cart from localStorage:", error)
      }
    }
  }, [])

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem("ecommerce-cart", JSON.stringify(cart))
  }, [cart])

  const addItem = (product: Product, quantity = 1) => {
    dispatch({ type: "ADD_ITEM", product, quantity })
  }

  const removeItem = (itemId: string) => {
    dispatch({ type: "REMOVE_ITEM", itemId })
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", itemId, quantity })
  }

  const clearCartHandler = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart: clearCartHandler,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
