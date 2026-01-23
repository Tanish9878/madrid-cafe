import QRCode from 'qrcode'
import { Table } from '@prisma/client'

export async function generateQRCode(table: Table): Promise<string> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  const url = `${baseUrl}/menu?table=${table.number}&guest=true`
  
  try {
    const qrCodeDataUrl = await QRCode.toDataURL(url, {
      width: 300,
      margin: 2,
      color: {
        dark: '#1a1a1a',
        light: '#FFFFFF',
      },
    })
    
    return qrCodeDataUrl
  } catch (error) {
    throw new Error('Failed to generate QR code')
  }
}

export function getQRCodeUrl(tableNumber: number): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  return `${baseUrl}/menu?table=${tableNumber}&guest=true`
}
