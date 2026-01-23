import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/utils/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    requireAuth(request)
    
    const { searchParams } = new URL(request.url)
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0]

    const startDate = new Date(date)
    startDate.setHours(0, 0, 0, 0)
    const endDate = new Date(date)
    endDate.setHours(23, 59, 59, 999)

    const orders = await prisma.order.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
        status: {
          not: 'CANCELLED',
        },
      },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    })

    const totalOrders = orders.length
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0)

    const itemCounts: Record<string, { name: string; count: number; revenue: number }> = {}
    
    orders.forEach(order => {
      order.items.forEach(item => {
        const itemId = item.menuItemId
        const itemName = item.menuItem.name
        const itemRevenue = item.price * item.quantity
        
        if (!itemCounts[itemId]) {
          itemCounts[itemId] = {
            name: itemName,
            count: 0,
            revenue: 0,
          }
        }
        
        itemCounts[itemId].count += item.quantity
        itemCounts[itemId].revenue += itemRevenue
      })
    })

    const mostOrderedItems = Object.values(itemCounts)
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    const statusCounts = {
      PENDING: orders.filter(o => o.status === 'PENDING').length,
      PREPARING: orders.filter(o => o.status === 'PREPARING').length,
      READY: orders.filter(o => o.status === 'READY').length,
      COMPLETED: orders.filter(o => o.status === 'COMPLETED').length,
    }

    return NextResponse.json({
      date,
      totalOrders,
      totalRevenue,
      mostOrderedItems,
      statusCounts,
    })
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    console.error('Analytics fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    )
  }
}
