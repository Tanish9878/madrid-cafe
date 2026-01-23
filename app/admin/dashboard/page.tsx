'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import OrdersPanel from '@/components/admin/OrdersPanel'
import AnalyticsPanel from '@/components/admin/AnalyticsPanel'
import MenuManagement from '@/components/admin/MenuManagement'
import TableManagement from '@/components/admin/TableManagement'

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'orders' | 'menu' | 'tables' | 'analytics'>('orders')
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        router.push('/admin')
      }
    } catch (error) {
      router.push('/admin')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cafe-dark">
        <div className="text-cafe-gold text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cafe-dark">
      <header className="bg-cafe-brown text-cafe-cream py-4 px-6 sticky top-0 z-20 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Madrid Cafe - Admin Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm">{user?.email}</span>
            <button onClick={handleLogout} className="btn-secondary text-sm">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-cafe-gold text-cafe-dark'
                : 'bg-cafe-brown text-cafe-cream hover:bg-opacity-80'
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'menu'
                ? 'bg-cafe-gold text-cafe-dark'
                : 'bg-cafe-brown text-cafe-cream hover:bg-opacity-80'
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => setActiveTab('tables')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'tables'
                ? 'bg-cafe-gold text-cafe-dark'
                : 'bg-cafe-brown text-cafe-cream hover:bg-opacity-80'
            }`}
          >
            Tables
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'analytics'
                ? 'bg-cafe-gold text-cafe-dark'
                : 'bg-cafe-brown text-cafe-cream hover:bg-opacity-80'
            }`}
          >
            Analytics
          </button>
        </div>

        {activeTab === 'orders' && <OrdersPanel />}
        {activeTab === 'menu' && <MenuManagement />}
        {activeTab === 'tables' && <TableManagement />}
        {activeTab === 'analytics' && <AnalyticsPanel />}
      </div>
    </div>
  )
}
