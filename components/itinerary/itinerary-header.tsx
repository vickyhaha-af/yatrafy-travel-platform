"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import type { TripData } from "./itinerary-builder"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Share2, Download, Users, Calendar, Wallet, Home } from "lucide-react"

interface ItineraryHeaderProps {
  tripData: TripData
}

export function ItineraryHeader({ tripData }: ItineraryHeaderProps) {
  const router = useRouter()

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Back + Title */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => router.push("/")}
                className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <Link
                href="/"
                className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                <Home className="w-5 h-5" />
              </Link>
            </div>
            <div className="border-l border-border pl-4">
              <h1 className="font-serif text-lg font-semibold text-foreground">{tripData.destination}</h1>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatDate(tripData.dates.start)} - {formatDate(tripData.dates.end)}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {tripData.travelers} travelers
                </span>
                <span className="flex items-center gap-1">
                  <Wallet className="w-3 h-3" />
                  {tripData.budget}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
              Book All
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
