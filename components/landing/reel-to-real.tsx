"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Instagram, Sparkles, LinkIcon, ArrowRight, Play, CheckCircle } from "lucide-react"

const sampleReels = [
  {
    id: 1,
    thumbnail: "/bali-swing-instagram-reel-tropical.jpg",
    destination: "Bali",
    username: "@wanderlust.diary",
  },
  {
    id: 2,
    thumbnail: "/santorini-blue-dome-instagram-aesthetic.jpg",
    destination: "Santorini",
    username: "@travel.dreams",
  },
  {
    id: 3,
    thumbnail: "/japan-cherry-blossom-instagram-reel.jpg",
    destination: "Japan",
    username: "@asia.explorer",
  },
]

const steps = ["Paste any travel reel URL", "AI extracts destinations & vibes", "Get a complete itinerary in seconds"]

export function ReelToReal() {
  const [reelUrl, setReelUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!reelUrl.trim()) return

    setIsLoading(true)
    // Simulate AI processing
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
      setTimeout(() => {
        router.push("/plan?source=reel")
      }, 1000)
    }, 2000)
  }

  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#833AB4]/10 via-[#FD1D1D]/10 to-[#F77737]/10 border border-pink-200 mb-6">
              <Instagram className="w-4 h-4 text-[#E4405F]" />
              <span className="text-sm font-medium text-foreground">Reel to Real</span>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">New</span>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4 text-balance">
              Turn travel reels into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737]">
                your itinerary
              </span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Saw something inspiring on Instagram? Paste the reel and our AI will extract the destinations, activities,
              and vibes to create your personalized trip plan.
            </p>

            {/* Steps */}
            <div className="space-y-4 mb-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold text-primary">{index + 1}</span>
                  </div>
                  <span className="text-foreground">{step}</span>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="url"
                  placeholder="Paste Instagram Reel URL here..."
                  value={reelUrl}
                  onChange={(e) => setReelUrl(e.target.value)}
                  disabled={isLoading || isSuccess}
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-secondary/50 border border-border text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all disabled:opacity-50"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading || isSuccess || !reelUrl.trim()}
                className="w-full sm:w-auto px-8 py-4 h-auto bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:opacity-90 text-white rounded-xl text-base font-semibold shadow-lg hover:shadow-xl transition-all group"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Analyzing reel...
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Creating your trip!
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Itinerary
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Right Content - Reel Previews */}
          <div className="relative">
            <div className="flex gap-4 justify-center lg:justify-end">
              {sampleReels.map((reel, index) => (
                <div
                  key={reel.id}
                  className={`relative w-36 sm:w-44 aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl transform ${
                    index === 1 ? "scale-110 z-10" : "opacity-80"
                  } hover:opacity-100 hover:scale-105 transition-all cursor-pointer`}
                  style={{
                    transform: `rotate(${index === 0 ? -6 : index === 2 ? 6 : 0}deg) translateY(${index === 1 ? 0 : 20}px)`,
                  }}
                  onClick={() => setReelUrl(`https://instagram.com/reel/${reel.id}`)}
                >
                  <img
                    src={reel.thumbnail || "/placeholder.svg"}
                    alt={`${reel.destination} reel`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Play className="w-5 h-5 text-white fill-white ml-1" />
                    </div>
                  </div>

                  {/* Reel Info */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-semibold text-sm">{reel.destination}</p>
                    <p className="text-white/70 text-xs">{reel.username}</p>
                  </div>

                  {/* Instagram Icon */}
                  <div className="absolute top-3 right-3">
                    <Instagram className="w-5 h-5 text-white" />
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-[#833AB4]/20 via-[#FD1D1D]/20 to-[#F77737]/20 rounded-full blur-3xl" />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
