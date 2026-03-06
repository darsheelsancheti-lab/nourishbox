// app/dashboard/page.tsx
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Navbar } from '@/components/layout/navbar'
import { DashboardContent } from '@/components/dashboard/dashboard-content'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'My Dashboard' }

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user) redirect('/auth/signin?callbackUrl=/dashboard')

  const userId = (session.user as any).id

  const [subscription, profile] = await Promise.all([
    prisma.subscription.findUnique({
      where: { userId },
      include: {
        plan: true,
        calorieTier: true,
        orders: { orderBy: { deliveryDate: 'desc' }, take: 5 },
      },
    }),
    prisma.userProfile.findUnique({ where: { userId } }),
  ])

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream-50 pt-20">
        <DashboardContent
          user={session.user}
          subscription={subscription ? JSON.parse(JSON.stringify(subscription)) : null}
          profile={profile ? JSON.parse(JSON.stringify(profile)) : null}
        />
      </main>
    </>
  )
}
