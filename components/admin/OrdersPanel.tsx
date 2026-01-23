'use client'

import { useEffect, useState } from 'react'

type OrderStatus = 'PENDING' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED'

interface OrderItem {
  id: string
  quantity: number
  price: number
  notes: string | null
  menuItem: {
    id: string
    name: string
  }
}

interface Order {
  id: string
  tableNumber: number
  status: OrderStatus
  totalAmount: number
  notes: string | null
  createdAt: string
  items: OrderItem[]
}

export default function OrdersPanel() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<OrderStatus | 'ALL'>('ALL')

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(fetchOrders, 5000) // Poll every 5 seconds
    return () => clearInterval(interval)
  }, [filter])

  const fetchOrders = async () => {
    try {
      const url = filter === 'ALL' 
        ? '/api/orders' 
        : `/api/orders?status=${filter}`
      
      const response = await fetch(url)
      const data = await response.json()
      setOrders(data.orders || [])
    } catch (error) {
      console.error('Failed to fetch orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        fetchOrders()
      }
    } catch (error) {
      console.error('Failed to update order:', error)
      alert('Failed to update order status')
    }
  }

  const getStatusBadgeClass = (status: OrderStatus) => {
    const classes = {
      PENDING: 'badge-pending',
      PREPARING: 'badge-preparing',
      READY: 'badge-ready',
      COMPLETED: 'badge-completed',
      CANCELLED: 'badge-cancelled',
    }
    return classes[status] || 'badge-pending'
  }

  const getStatusOptions = (currentStatus: OrderStatus): OrderStatus[] => {
    const flow: Record<OrderStatus, OrderStatus[]> = {
      PENDING: ['PREPARING', 'CANCELLED'],
      PREPARING: ['READY', 'CANCELLED'],
      READY: ['COMPLETED', 'CANCELLED'],
      COMPLETED: [],
      CANCELLED: [],
    }
    return flow[currentStatus] || []
  }

  if (loading && orders.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-cafe-light">Loading orders...</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {(['ALL', 'PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              filter === status
                ? 'bg-cafe-gold text-cafe-dark'
                : 'bg-cafe-brown text-cafe-cream hover:bg-opacity-80'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {orders.map(order => (
          <div key={order.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-cafe-gold">
                  Table {order.tableNumber}
                </h3>
                <p className="text-sm text-cafe-light">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-cafe-cream">
                    {item.quantity}x {item.menuItem.name}
                  </span>
                  <span className="text-cafe-gold">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {order.notes && (
              <div className="mb-4 p-2 bg-cafe-brown/20 rounded text-sm text-cafe-light">
                <strong>Order Notes:</strong> {order.notes}
              </div>
            )}

            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold text-cafe-cream">Total:</span>
              <span className="text-xl font-bold text-cafe-gold">
                ₹{order.totalAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex gap-2 flex-wrap">
              {getStatusOptions(order.status).map(status => (
                <button
                  key={status}
                  onClick={() => updateOrderStatus(order.id, status)}
                  className={`btn-secondary text-sm ${
                    status === 'CANCELLED' ? 'btn-danger' : ''
                  }`}
                >
                  Mark as {status}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-cafe-light text-lg">No orders found</p>
        </div>
      )}
    </div>
  )
}
