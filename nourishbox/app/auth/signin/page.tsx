// app/auth/signin/page.tsx
import { Suspense } from 'react'
import { SignInForm } from '@/components/auth/signin-form'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Sign In' }

export default function SignInPage() {
  return (
    <Suspense fallback={<div />}>
      <SignInForm />
    </Suspense>
  )
}
