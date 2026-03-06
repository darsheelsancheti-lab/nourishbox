// app/admin/page.tsx
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { AdminDashboard } from '@/components/admin/admin-dashboard'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin Dashboard' }

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user || (session.user as any).role !== 'ADMIN') {
    redirect('/')
  }

  // Fetch admin stats
  const [
    totalSubscribers,
    activeSubscribers,
    cancelledCount,
    pausedCount,
    planDistribution,
    recentSubscriptions,
  ] = await Promise.all([
    prisma.subscription.count(),
    prisma.subscription.count({ where: { status: 'ACTIVE' } }),
    prisma.subscription.count({ where: { status: 'CANCELLED' } }),
    prisma.subscription.count({ where: { status: 'PAUSED' } }),
    prisma.subscription.groupBy({
      by: ['planId'],
      _count: { planId: true },
    }),
    prisma.subscription.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } }, plan: true, calorieTier: true },
    }),
  ])

  const plans = await prisma.plan.findMany()
  const planMap = Object.fromEntries(plans.map(p => [p.id, p.name]))

  return (
    <AdminDashboard
      stats={{ totalSubscribers, activeSubscribers, cancelledCount, pausedCount }}
      planDistribution={planDistribution.map(p => ({ plan: planMap[p.planId] || p.planId, count: p._count.planId }))}
      recentSubscriptions={JSON.parse(JSON.stringify(recentSubscriptions))}
    />
  )
}
