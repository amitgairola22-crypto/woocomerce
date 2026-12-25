import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// Keep the default Node.js runtime: the edge runtime crashes this route on OpenNext/Cloudflare.
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`
    return NextResponse.json({ status: 'ok' })
  } catch {
    return NextResponse.json({ status: 'error' }, { status: 503 })
  }
}
