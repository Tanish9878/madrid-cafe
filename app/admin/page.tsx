'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import LoginForm from '@/components/LoginForm'

export default function AdminPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        router.push('/admin/dashboard')
      }
    } catch (error) {
      // Not authenticated
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cafe-dark">
        <div className="text-cafe-gold text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cafe-dark flex items-center justify-center px-4">
      <div className="card max-w-md w-full">
        <h1 className="text-3xl font-bold text-cafe-gold mb-2 text-center">
          Madrid Cafe
        </h1>
        <p className="text-cafe-light text-center mb-8">Admin Login</p>
        <LoginForm />
      </div>
    </div>
  )
}
