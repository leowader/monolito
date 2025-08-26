"use client"

import { useState } from "react"
import type { Product } from "@/types/ecommerce"

export function useCartNotification() {
  const [notification, setNotification] = useState<{
    product: Product | null
    isVisible: boolean
  }>({
    product: null,
    isVisible: false,
  })

  const showNotification = (product: Product) => {
    setNotification({
      product,
      isVisible: true,
    })
  }

  const hideNotification = () => {
    setNotification({
      product: null,
      isVisible: false,
    })
  }

  return {
    notification,
    showNotification,
    hideNotification,
  }
}
