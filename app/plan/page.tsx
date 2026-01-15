import { ItineraryBuilder } from "@/components/itinerary/itinerary-builder"

export const metadata = {
  title: "Plan Your Trip - Yatrafy",
  description: "AI-powered itinerary builder with real-time collaboration",
}

export default function PlanPage() {
  return (
    <main className="min-h-screen bg-background">
      <ItineraryBuilder />
    </main>
  )
}
