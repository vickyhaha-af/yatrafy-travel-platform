import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { TravelStyles } from "@/components/landing/travel-styles"
import { FeaturedDestinations } from "@/components/landing/featured-destinations"
import { ReelToReal } from "@/components/landing/reel-to-real"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Testimonials } from "@/components/landing/testimonials"
import { TrustBanner } from "@/components/landing/trust-banner"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <TrustBanner />
      <FeaturedDestinations />
      <TravelStyles />
      <ReelToReal />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </main>
  )
}
