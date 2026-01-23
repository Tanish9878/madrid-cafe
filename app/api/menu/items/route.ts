import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/utils/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    requireAuth(request)
    
    const body = await request.json()
    const { name, description, price, categoryId, imageUrl, isAvailable, isVeg } = body

    if (!name || !price || !categoryId) {
      return NextResponse.json(
        { error: 'Name, price, and category are required' },
        { status: 400 }
      )
    }

    const menuItem = await prisma.menuItem.create({
      data: {
        name,
        description: description || null,
        price: parseFloat(price),
        categoryId,
        imageUrl: imageUrl || null,
        isAvailable: isAvailable !== false,
        isVeg: isVeg === true,
      },
      include: {
        category: true,
      },
    })

    return NextResponse.json({ menuItem }, { status: 201 })
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    console.error('Menu item creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create menu item' },
      { status: 500 }
    )
  }
}
