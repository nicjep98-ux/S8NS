import FreeShippingBar from '@/components/FreeShippingBar'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import Ingredients from '@/components/Ingredients'
import Benefits from '@/components/Benefits'
import Comparison from '@/components/Comparison'
import HowItWorks from '@/components/HowItWorks'
import PlanSelector from '@/components/PlanSelector'
import ReviewsSummary from '@/components/ReviewsSummary'
import Reviews from '@/components/Reviews'
import FAQ from '@/components/FAQ'
import Disclaimer from '@/components/Disclaimer'
import Footer from '@/components/Footer'
import SeoSchema from '@/components/SeoSchema'
import PageEvents from '@/components/PageEvents'
export default function HomePage(){
  return (<main>
    <FreeShippingBar /><Hero /><TrustBar />
    <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8"><Ingredients /><Benefits /></section>
    <section className="max-w-6xl mx-auto px-4 py-6"><PlanSelector /></section>
    <Comparison /><HowItWorks /><ReviewsSummary /><Reviews /><FAQ /><Disclaimer /><Footer />
  </main>)
}