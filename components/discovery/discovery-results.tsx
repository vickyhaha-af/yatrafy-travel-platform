"use client"

import type { Destination } from "./discovery-swiper"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, MapPin, ArrowRight, RotateCcw, Plane, Heart } from "lucide-react"
import Link from "next/link"

interface DiscoveryResultsProps {
  likedDestinations: Destination[]
  onReset: () => void
}

export function DiscoveryResults({ likedDestinations, onReset }: DiscoveryResultsProps) {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-md">
                <span className="text-primary-foreground font-bold text-lg">Y</span>
              </div>
              <span className="font-serif text-xl font-semibold text-foreground">Yatrafy</span>
            </Link>
            <Button variant="outline" size="sm" onClick={onReset} className="gap-2 bg-transparent">
              <RotateCcw className="w-4 h-4" />
              Start Over
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Results Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/10 to-orange-500/10 border border-pink-200 mb-6">
            <Heart className="w-4 h-4 text-pink-500" />
            <span className="text-sm font-medium text-foreground">Discovery Complete</span>
            <Sparkles className="w-4 h-4 text-orange-500" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4 text-balance">
            {likedDestinations.length > 0 ? "Your Dream Destinations" : "No Matches Yet"}
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            {likedDestinations.length > 0
              ? `Based on your preferences, we found ${likedDestinations.length} perfect destination${likedDestinations.length > 1 ? "s" : ""} for your next adventure`
              : "Try swiping right on some destinations to find your matches"}
          </p>
        </div>

        {/* Liked Destinations */}
        {likedDestinations.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {likedDestinations.map((dest) => (
                <Card
                  key={dest.id}
                  className="overflow-hidden border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300 cursor-pointer group"
                  onClick={() => router.push(`/destinations/${dest.slug}`)}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={dest.image || "/placeholder.svg"}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-serif text-2xl font-semibold mb-1">{dest.name}</h3>
                      <div className="flex items-center gap-1.5 text-white/90">
                        <MapPin className="w-4 h-4" />
                        <span>{dest.country}</span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <p className="text-muted-foreground mb-4">{dest.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {dest.vibe.map((v) => (
                        <span key={v} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          {v}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center bg-card rounded-2xl border border-border p-8 shadow-lg">
              <Plane className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-2">Ready to plan your trip?</h2>
              <p className="text-muted-foreground mb-6">
                Our AI will create a personalized itinerary based on your preferences
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 py-6 h-auto text-base font-semibold shadow-lg group"
                onClick={() => router.push("/plan?destinations=" + likedDestinations.map((d) => d.slug).join(","))}
              >
                Plan My Trip with AI
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-12 bg-card rounded-2xl border border-border">
            <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
              <Heart className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground mb-6">Swipe right on destinations you love!</p>
            <Button
              onClick={onReset}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
            >
              Try Again
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
