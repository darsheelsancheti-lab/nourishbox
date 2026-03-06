'use client'
// app/quiz/page.tsx
import { Navbar } from '@/components/layout/navbar'
import { QuizForm } from '@/components/quiz/quiz-form'

export default function QuizPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream-50 pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-forest-500 font-semibold text-sm uppercase tracking-widest">Free · 2 Minutes</span>
            <h1 className="font-display text-4xl font-bold text-dark mt-2 mb-3">
              Find your perfect plan
            </h1>
            <p className="text-gray-500">
              Answer 6 quick questions and we'll match you with the ideal meal plan and calorie tier.
            </p>
          </div>
          <QuizForm />
        </div>
      </main>
    </>
  )
}
