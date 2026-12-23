import { createContext, useContext, useEffect, useState } from "react"

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("creamy-cart")) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem("creamy-cart", JSON.stringify(items))
  }, [items])

  function addItem(newItem) {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.key === newItem.key)
      if (existingItem) {
        return currentItems.map((item) =>
          item.key === newItem.key
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item,
        )
      }
      return [...currentItems, newItem]
    })
  }

  function removeItem(key) {
    setItems((currentItems) => currentItems.filter((item) => item.key !== key))
  }

  function updateQuantity(key, quantity) {
    if (quantity < 1) {
      removeItem(key)
      return
    }
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.key === key ? { ...item, quantity } : item,
      ),
    )
  }

  function clearCart() {
    setItems([])
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  )

  return (
    <>
      <CartContext.Provider
        value={{
          items,
          addItem,
          removeItem,
          updateQuantity,
          clearCart,
          totalItems,
          totalPrice,
        }}
      >
        {children}
      </CartContext.Provider>
    </>
  )
}

export function useCart() {
  return useContext(CartContext)
}