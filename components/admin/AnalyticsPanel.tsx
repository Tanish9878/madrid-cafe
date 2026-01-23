'use client'

import { useEffect, useState } from 'react'

interface Analytics {
  date: string
  totalOrders: number
  totalRevenue: number
  mostOrderedItems: Array<{
    name: string
    count: number
    revenue: number
  }>
  statusCounts: {
    PENDING: number
    PREPARING: number
    READY: number
    COMPLETED: number
  }
}

export default function AnalyticsPanel() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    fetchAnalytics()
  }, [date])

  const fetchAnalytics = async () => {
    try {
      const response = await fetch(`/api/analytics?date=${date}`)
      const data = await response.json()
      setAnalytics(data)
    } catch (error) {
      console.error('Failed to fetch analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="card text-center py-12">
        <p className="text-cafe-light">Loading analytics...</p>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="card text-center py-12">
        <p className="text-cafe-light">No data available</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <label className="text-cafe-cream font-semibold">Date:</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="input-field"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="text-lg font-semibold text-cafe-gold mb-2">
            Total Orders
          </h3>
          <p className="text-3xl font-bold text-cafe-cream">
            {analytics.totalOrders}
          </p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-cafe-gold mb-2">
            Total Revenue
          </h3>
          <p className="text-3xl font-bold text-cafe-cream">
            ₹{analytics.totalRevenue.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-cafe-gold mb-4">
          Order Status Breakdown
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-cafe-light">Pending</p>
            <p className="text-2xl font-bold text-yellow-400">
              {analytics.statusCounts.PENDING}
            </p>
          </div>
          <div>
            <p className="text-sm text-cafe-light">Preparing</p>
            <p className="text-2xl font-bold text-blue-400">
              {analytics.statusCounts.PREPARING}
            </p>
          </div>
          <div>
            <p className="text-sm text-cafe-light">Ready</p>
            <p className="text-2xl font-bold text-green-400">
              {analytics.statusCounts.READY}
            </p>
          </div>
          <div>
            <p className="text-sm text-cafe-light">Completed</p>
            <p className="text-2xl font-bold text-gray-400">
              {analytics.statusCounts.COMPLETED}
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-cafe-gold mb-4">
          Most Ordered Items
        </h3>
        <div className="space-y-3">
          {analytics.mostOrderedItems.length > 0 ? (
            analytics.mostOrderedItems.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-3 bg-cafe-brown/20 rounded-lg"
              >
                <div>
                  <p className="font-semibold text-cafe-cream">{item.name}</p>
                  <p className="text-sm text-cafe-light">
                    {item.count} orders
                  </p>
                </div>
                <p className="text-cafe-gold font-bold">
                  ₹{item.revenue.toFixed(2)}
                </p>
              </div>
            ))
          ) : (
            <p className="text-cafe-light text-center py-4">
              No items ordered today
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
