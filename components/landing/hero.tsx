"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Search, MapPin, Calendar, Users, Sparkles, Heart, ArrowRight, Play } from "lucide-react"
import Link from "next/link"
import { GuidedTripPlanner } from "@/components/trip-planning/guided-trip-planner"

const popularDestinations = [
  { name: "Bali", emoji: "🌴" },
  { name: "Maldives", emoji: "🏝️" },
  { name: "Switzerland", emoji: "🏔️" },
  { name: "Japan", emoji: "🗾" },
  { name: "Iceland", emoji: "🌋" },
]

export function Hero() {
  const [destination, setDestination] = useState("")
  const [dates, setDates] = useState("")
  const [travelers, setTravelers] = useState("2 Adults")
  const router = useRouter()

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (destination) params.set("destination", destination)
    if (dates) params.set("dates", dates)
    if (travelers) params.set("travelers", travelers)
    router.push(`/plan?${params.toString()}`)
  }

  const handlePopularClick = (dest: string) => {
    setDestination(dest)
    router.push(`/destinations/${dest.toLowerCase()}`)
  }

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-12 overflow-hidden">
      {/* Background with Video-like Effect */}
      <div className="absolute inset-0 z-0">
        <img src="/aerial-view-santorini-greece-blue-domes-ocean-suns.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur border border-border shadow-lg mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">AI-Powered Travel Planning</span>
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.1] text-balance mb-5">
              Your dream trip,{" "}
              <span className="text-primary relative">
                crafted by AI
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 5.5C47.6667 2.16667 141.4 -2.1 199 5.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="text-primary/40"
                  />
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
              Tell us where you want to go. Our AI creates personalized itineraries with real-time safety alerts, local
              secrets, and seamless booking.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-8">
              <Link href="/discover">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 border-pink-500/30 bg-gradient-to-r from-pink-500/10 to-orange-500/10 text-pink-600 hover:from-pink-500/20 hover:to-orange-500/20 gap-2 h-12 px-6"
                >
                  <Heart className="w-5 h-5" />
                  Not sure? Try Travel Tinder
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button
                  size="lg"
                  variant="ghost"
                  className="rounded-full gap-2 h-12 px-6 text-muted-foreground hover:text-foreground"
                >
                  <Play className="w-4 h-4" />
                  See how it works
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 text-sm">
              <div>
                <p className="text-2xl font-semibold text-foreground">50K+</p>
                <p className="text-muted-foreground">Trips Planned</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-semibold text-foreground">4.9</p>
                <p className="text-muted-foreground">User Rating</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-semibold text-foreground">24/7</p>
                <p className="text-muted-foreground">AI Support</p>
              </div>
            </div>
          </div>

          {/* Right Content - Guided Trip Planner */}
          <div className="lg:ml-auto w-full max-w-md">
            <GuidedTripPlanner />
          </div>
        </div>
      </div>
    </section>
  )
}
