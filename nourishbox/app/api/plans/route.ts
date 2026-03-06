// app/api/plans/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const plans = await prisma.plan.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    include: { calorieTiers: { orderBy: { calories: 'asc' } } },
  })
  return NextResponse.json({ plans })
}
