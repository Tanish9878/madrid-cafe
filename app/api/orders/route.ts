import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { OrderStatus } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { tableNumber, items, notes } = body

    if (!tableNumber || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Table number and items are required' },
        { status: 400 }
      )
    }

    const table = await prisma.table.findUnique({
      where: { number: parseInt(tableNumber) },
    })

    if (!table || !table.isActive) {
      return NextResponse.json(
        { error: 'Invalid or inactive table' },
        { status: 400 }
      )
    }

    let totalAmount = 0
    const orderItems = []

    for (const item of items) {
      const menuItem = await prisma.menuItem.findUnique({
        where: { id: item.menuItemId },
      })

      if (!menuItem || !menuItem.isAvailable) {
        return NextResponse.json(
          { error: `Item ${item.name || menuItem?.name || 'unknown'} is not available` },
          { status: 400 }
        )
      }

      const itemTotal = menuItem.price * item.quantity
      totalAmount += itemTotal

      orderItems.push({
        menuItemId: menuItem.id,
        quantity: item.quantity,
        price: menuItem.price,
        notes: item.notes || null,
      })
    }

    const order = await prisma.order.create({
      data: {
        tableId: table.id,
        tableNumber: table.number,
        status: OrderStatus.PENDING,
        totalAmount,
        notes: notes || null,
        items: {
          create: orderItems,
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

    return NextResponse.json({ order }, { status: 201 })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') as OrderStatus | null
    const tableNumber = searchParams.get('tableNumber')
    const date = searchParams.get('date')

    const where: any = {}
    
    if (status) {
      where.status = status
    }
    
    if (tableNumber) {
      where.tableNumber = parseInt(tableNumber)
    }
    
    if (date) {
      const startDate = new Date(date)
      startDate.setHours(0, 0, 0, 0)
      const endDate = new Date(date)
      endDate.setHours(23, 59, 59, 999)
      
      where.createdAt = {
        gte: startDate,
        lte: endDate,
      }
    }

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    })

    return NextResponse.json({ orders })
  } catch (error) {
    console.error('Orders fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
