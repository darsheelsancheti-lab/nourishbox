// app/plans/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'

const planData: Record<string, any> = {
  'clean-eating': {
    name: 'Clean Eating', icon: '🌿', tagline: 'Whole foods, real results',
    color: '#2d7d46', lightColor: '#f0f7f1',
    description: 'Our Clean Eating plan is built on the principle that food should be as close to its natural state as possible. Every meal is crafted from whole, minimally processed ingredients to maximize nutrient density, support gut health, and provide sustained energy throughout your day.',
    tiers: [
      { calories: 1400, label: 'Light', monthly: 189, quarterly: 169 },
      { calories: 1800, label: 'Standard', monthly: 219, quarterly: 195 },
      { calories: 2200, label: 'Active', monthly: 249, quarterly: 220 },
    ],
    features: ['Whole food ingredients only', 'Anti-inflammatory recipes', 'Gut-health optimised', 'Gluten-light options', '5 meals per day', 'Weekly menu variety'],
    sampleMeals: ['Quinoa & Roasted Vegetable Buddha Bowl', 'Wild Salmon with Asparagus & Lemon Tahini', 'Açaí & Chia Overnight Oats', 'Chickpea & Spinach Coconut Curry', 'Grilled Chicken with Sweet Potato & Kale'],
    bestFor: ['Improving gut health', 'Boosting energy levels', 'Anti-inflammatory eating', 'Clean eating beginners'],
  },
  'weight-balance': {
    name: 'Weight Balance', icon: '⚖️', tagline: 'Smart calories, sustainable results',
    color: '#f4a261', lightColor: '#fff7f0',
    description: 'Designed by nutritionists for sustainable, science-backed weight management. Every meal is precisely portioned and macro-balanced to keep you in your target calorie zone without ever feeling deprived.',
    tiers: [
      { calories: 1200, label: 'Deficit', monthly: 179, quarterly: 159 },
      { calories: 1500, label: 'Maintenance', monthly: 209, quarterly: 185 },
      { calories: 1800, label: 'Recomp', monthly: 229, quarterly: 205 },
    ],
    features: ['Precision macro tracking', 'Calorie-controlled portions', 'Balanced carb cycling', 'Satiety-focused recipes', 'Daily progress tracking', 'Dietitian approved'],
    sampleMeals: ['Turkey & Vegetable Stuffed Peppers', 'Greek Salad with Grilled Halloumi', 'Protein Overnight Oats with Berries', 'Baked Cod with Roasted Tomatoes', 'Zucchini Noodles with Lean Bolognese'],
    bestFor: ['Weight loss goals', 'Body recomposition', 'Calorie-conscious eaters', 'Long-term maintenance'],
  },
  'high-protein': {
    name: 'High Protein', icon: '💪', tagline: 'Build muscle, perform better',
    color: '#1a1a2e', lightColor: '#f5f5f7',
    description: 'Every meal in our High Protein plan is engineered with 40%+ protein ratio to fuel muscle growth, accelerate recovery, and keep you performing at your peak. Designed for athletes, gym-goers, and anyone serious about building strength.',
    tiers: [
      { calories: 2000, label: 'Lean', monthly: 229, quarterly: 205 },
      { calories: 2500, label: 'Build', monthly: 259, quarterly: 230 },
      { calories: 3000, label: 'Bulk', monthly: 289, quarterly: 255 },
    ],
    features: ['40%+ protein per meal', 'Post-workout optimised', 'Lean muscle support', 'Fast-absorbing proteins', '5–6 meals per day', 'Macro tracking app'],
    sampleMeals: ['Grilled Chicken Breast & Brown Rice Power Bowl', 'Beef & Broccoli Stir-Fry with Quinoa', 'Egg White Omelette with Turkey & Spinach', 'Tuna Poke Bowl with Edamame', 'Cottage Cheese & Fruit Protein Parfait'],
    bestFor: ['Muscle building', 'Athletic performance', 'Post-workout recovery', 'High activity lifestyles'],
  },
}

export function generateStaticParams() {
  return Object.keys(planData).map(slug => ({ slug }))
}

export default function PlanDetailPage({ params }: { params: { slug: string } }) {
  const plan = planData[params.slug]
  if (!plan) notFound()

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <div className="pt-16 pb-20 px-4" style={{ background: plan.lightColor }}>
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-4">{plan.icon}</div>
            <h1 className="font-display text-5xl font-bold text-dark mb-3">{plan.name}</h1>
            <p className="text-xl text-gray-500 mb-6">{plan.tagline}</p>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">{plan.description}</p>
          </div>
        </div>

        {/* Pricing tiers */}
        <section className="section-pad bg-white">
          <div className="container-max">
            <h2 className="font-display text-3xl font-bold text-dark text-center mb-12">Choose your calorie tier</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {plan.tiers.map((tier: any, i: number) => (
                <div key={tier.calories} className={`card p-6 text-center hover:shadow-lg transition-all ${i === 1 ? 'ring-2 border-0' : ''}`}
                  style={i === 1 ? { ringColor: plan.color } : {}}>
                  {i === 1 && <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: plan.color }}>Most Popular</div>}
                  <div className="font-semibold text-sm text-gray-400 uppercase tracking-wide mb-1">{tier.label}</div>
                  <div className="font-display text-4xl font-bold text-dark mb-1">{tier.calories.toLocaleString()}</div>
                  <div className="text-xs text-gray-400 mb-5">kcal / day</div>
                  <div className="space-y-2 mb-6">
                    <div className="font-display text-3xl font-bold text-dark">${tier.monthly}<span className="text-sm text-gray-400 font-normal">/mo</span></div>
                    <div className="text-xs text-forest-500 font-medium">${tier.quarterly}/mo on 3-month plan</div>
                  </div>
                  <Link
                    href={`/checkout?plan=${params.slug}&calories=${tier.calories}`}
                    className="block w-full py-3 rounded-full text-sm font-semibold text-white transition-all hover:opacity-90"
                    style={{ background: plan.color }}
                  >
                    Start My Plan
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features + Sample meals */}
        <section className="section-pad" style={{ background: plan.lightColor }}>
          <div className="container-max">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="font-display text-2xl font-bold text-dark mb-6">What's included</h2>
                <ul className="space-y-3">
                  {plan.features.map((f: string) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: plan.color }}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-dark mb-6">Sample meals</h2>
                <ul className="space-y-3">
                  {plan.sampleMeals.map((meal: string) => (
                    <li key={meal} className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="text-lg">🍽️</span>
                      {meal}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-pad bg-dark text-white text-center">
          <h2 className="font-display text-4xl font-bold mb-4">Ready to start {plan.name}?</h2>
          <p className="text-gray-400 mb-8">Take the 2-minute quiz to confirm this is the right plan for you, or subscribe directly.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quiz" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-dark">Take the Quiz</Link>
            <Link href={`/checkout?plan=${params.slug}`} className="btn-coral flex items-center justify-center gap-2">
              Start {plan.name} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
