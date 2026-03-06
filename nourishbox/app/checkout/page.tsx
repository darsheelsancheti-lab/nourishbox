'use client'
// app/checkout/page.tsx
import { Suspense } from 'react'
import { Navbar } from '@/components/layout/navbar'
import { CheckoutForm } from '@/components/checkout/checkout-form'

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream-50 pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="font-display text-4xl font-bold text-dark mb-2">Complete your subscription</h1>
            <p className="text-gray-500">Secure checkout powered by Stripe. Cancel or pause anytime.</p>
          </div>
          <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
            <CheckoutForm />
          </Suspense>
        </div>
      </main>
    </>
  )
}
