import { NextRequest } from 'next/server'
import { verifyToken, JWTPayload } from './jwt'

export interface AuthRequest extends NextRequest {
  user?: JWTPayload
}

export function getAuthToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7)
  }
  
  const cookie = request.cookies.get('auth-token')
  return cookie?.value || null
}

export function requireAuth(request: NextRequest): JWTPayload {
  const token = getAuthToken(request)
  if (!token) {
    throw new Error('Unauthorized')
  }

  const payload = verifyToken(token)
  if (!payload || payload.role !== 'ADMIN') {
    throw new Error('Unauthorized')
  }

  return payload
}
