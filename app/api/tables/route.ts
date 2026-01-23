import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/utils/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const tables = await prisma.table.findMany({
      orderBy: { number: 'asc' },
      include: {
        _count: {
          select: { orders: true },
        },
      },
    })

    return NextResponse.json({ tables })
  } catch (error) {
    console.error('Tables fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tables' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    requireAuth(request)
    
    const body = await request.json()
    const { number } = body

    if (!number || typeof number !== 'number') {
      return NextResponse.json(
        { error: 'Table number is required' },
        { status: 400 }
      )
    }

    const existingTable = await prisma.table.findUnique({
      where: { number },
    })

    if (existingTable) {
      return NextResponse.json(
        { error: 'Table number already exists' },
        { status: 400 }
      )
    }

    const table = await prisma.table.create({
      data: {
        number,
        isActive: true,
      },
    })

    return NextResponse.json({ table }, { status: 201 })
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    console.error('Table creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create table' },
      { status: 500 }
    )
  }
}
