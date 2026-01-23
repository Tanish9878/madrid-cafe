'use client'

import { useEffect, useState } from 'react'
import { generateQRCode } from '@/lib/services/qr'

interface Table {
  id: string
  number: number
  isActive: boolean
  _count: {
    orders: number
  }
}

export default function TableManagement() {
  const [tables, setTables] = useState<Table[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [qrData, setQrData] = useState<{ tableNumber: number; qrCode: string } | null>(null)

  useEffect(() => {
    fetchTables()
  }, [])

  const fetchTables = async () => {
    try {
      const response = await fetch('/api/tables')
      const data = await response.json()
      setTables(data.tables || [])
    } catch (error) {
      console.error('Failed to fetch tables:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddTable = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const number = parseInt(formData.get('number') as string)

    try {
      const response = await fetch('/api/tables', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ number }),
      })

      if (response.ok) {
        fetchTables()
        setShowAddForm(false)
        e.currentTarget.reset()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to create table')
      }
    } catch (error) {
      alert('Failed to create table')
    }
  }

  const handleDeleteTable = async (id: string) => {
    if (!confirm('Are you sure you want to delete this table?')) return

    try {
      const response = await fetch(`/api/tables/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchTables()
      } else {
        alert('Failed to delete table')
      }
    } catch (error) {
      alert('Failed to delete table')
    }
  }

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      const response = await fetch(`/api/tables/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !isActive }),
      })

      if (response.ok) {
        fetchTables()
      }
    } catch (error) {
      alert('Failed to update table')
    }
  }

  const handleGenerateQR = async (table: Table) => {
    try {
      const response = await fetch(`/api/tables/${table.id}/qr`)
      const data = await response.json()
      setQrData({
        tableNumber: table.number,
        qrCode: data.qrCode,
      })
    } catch (error) {
      alert('Failed to generate QR code')
    }
  }

  const downloadQR = () => {
    if (!qrData) return

    const link = document.createElement('a')
    link.href = qrData.qrCode
    link.download = `table-${qrData.tableNumber}-qr.png`
    link.click()
  }

  if (loading) {
    return (
      <div className="card text-center py-12">
        <p className="text-cafe-light">Loading tables...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-cafe-gold">Tables</h2>
        <button onClick={() => setShowAddForm(true)} className="btn-primary">
          Add Table
        </button>
      </div>

      {showAddForm && (
        <div className="card">
          <h3 className="text-xl font-bold text-cafe-gold mb-4">Add New Table</h3>
          <form onSubmit={handleAddTable} className="space-y-4">
            <div>
              <label className="block text-cafe-cream mb-2">Table Number *</label>
              <input
                type="number"
                name="number"
                required
                min="1"
                className="input-field"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {qrData && (
        <div className="card">
          <h3 className="text-xl font-bold text-cafe-gold mb-4">
            QR Code for Table {qrData.tableNumber}
          </h3>
          <div className="flex flex-col items-center gap-4">
            <img
              src={qrData.qrCode}
              alt={`QR Code for Table ${qrData.tableNumber}`}
              className="border border-cafe-brown rounded-lg p-4 bg-white"
            />
            <button onClick={downloadQR} className="btn-primary">
              Download QR Code
            </button>
            <button
              onClick={() => setQrData(null)}
              className="btn-secondary"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tables.map(table => (
          <div key={table.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-cafe-gold">
                  Table {table.number}
                </h3>
                <p className="text-sm text-cafe-light">
                  {table._count.orders} orders
                </p>
              </div>
              <span
                className={`badge ${
                  table.isActive ? 'badge-ready' : 'badge-cancelled'
                }`}
              >
                {table.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => handleToggleActive(table.id, table.isActive)}
                className={`btn-secondary text-sm ${
                  table.isActive ? 'btn-danger' : ''
                }`}
              >
                {table.isActive ? 'Deactivate' : 'Activate'}
              </button>
              <button
                onClick={() => handleGenerateQR(table)}
                className="btn-primary text-sm"
              >
                Generate QR
              </button>
              <button
                onClick={() => handleDeleteTable(table.id)}
                className="btn-danger text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {tables.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-cafe-light text-lg">No tables found</p>
        </div>
      )}
    </div>
  )
}
