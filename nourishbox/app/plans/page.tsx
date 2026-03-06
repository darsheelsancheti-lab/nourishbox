// app/plans/page.tsx
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { PlansPreviewSection } from '@/components/sections/plans-preview'
import { QuizCtaSection } from '@/components/sections/quiz-cta'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Meal Plans',
  description: 'Explore our three nutritionist-designed meal plans: Clean Eating, Weight Balance, and High Protein.',
}

export default function PlansPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-cream-50 pt-16 pb-2 text-center px-4">
          <span className="text-forest-500 font-semibold text-sm uppercase tracking-widest">Our Plans</span>
          <h1 className="font-display text-5xl font-bold text-dark mt-2 mb-4">
            Every plan, explained
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Three paths, one goal: structured healthy eating that fits your life and your goals.
          </p>
        </div>
        <PlansPreviewSection />
        <QuizCtaSection />
      </main>
      <Footer />
    </>
  )
}
