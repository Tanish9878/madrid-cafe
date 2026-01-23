'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import MenuDisplay from '@/components/MenuDisplay'
import Cart from '@/components/Cart'
import OrderSuccess from '@/components/OrderSuccess'

interface MenuCategory {
  id: string
  name: string
  description: string | null
  items: MenuItem[]
}

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  imageUrl: string | null
  isAvailable: boolean
  isVeg: boolean
}

interface CartItem extends MenuItem {
  quantity: number
  notes: string
}

export default function MenuPage() {
  const searchParams = useSearchParams()
  const tableNumber = searchParams.get('table')
  const [categories, setCategories] = useState<MenuCategory[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  useEffect(() => {
    if (!tableNumber) {
      alert('Invalid table number')
      return
    }

    fetchMenu()
  }, [tableNumber])

  const fetchMenu = async () => {
    try {
      const response = await fetch('/api/menu')
      const data = await response.json()
      setCategories(data.categories || [])
    } catch (error) {
      console.error('Failed to fetch menu:', error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = (item: MenuItem) => {
    if (!item.isAvailable) return

    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { ...item, quantity: 1, notes: '' }]
    })
  }

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === itemId
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  const updateNotes = (itemId: string, notes: string) => {
    setCart(prev =>
      prev.map(item => (item.id === itemId ? { ...item, notes } : item))
    )
  }

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId))
  }

  const placeOrder = async () => {
    if (cart.length === 0 || !tableNumber) return

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableNumber: parseInt(tableNumber),
          items: cart.map(item => ({
            menuItemId: item.id,
            quantity: item.quantity,
            notes: item.notes,
            name: item.name,
          })),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setOrderId(data.order.id)
        setOrderPlaced(true)
        setCart([])
      } else {
        alert(data.error || 'Failed to place order')
      }
    } catch (error) {
      console.error('Order placement error:', error)
      alert('Failed to place order. Please try again.')
    }
  }

  if (orderPlaced) {
    return <OrderSuccess orderId={orderId} tableNumber={tableNumber} />
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-cafe-gold text-xl">Loading menu...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cafe-dark">
      <header className="bg-cafe-brown text-cafe-cream py-4 px-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Madrid Cafe</h1>
          <div className="text-sm">Table {tableNumber}</div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <MenuDisplay categories={categories} onAddToCart={addToCart} />
          </div>
          <div className="lg:col-span-1">
            <Cart
              cart={cart}
              onUpdateQuantity={updateQuantity}
              onUpdateNotes={updateNotes}
              onRemove={removeFromCart}
              onPlaceOrder={placeOrder}
              tableNumber={tableNumber}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
