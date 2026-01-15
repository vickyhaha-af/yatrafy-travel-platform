"use client"

import { useRouter } from "next/navigation"
import { Heart, Users, Compass, Umbrella } from "lucide-react"

const travelStyles = [
  {
    id: "honeymoon",
    title: "Honeymoon",
    description: "Romantic escapes for two",
    icon: Heart,
    image: "/romantic-couple-beach-sunset-maldives-honeymoon.jpg",
    gradient: "from-pink-500/80 to-rose-600/80",
  },
  {
    id: "family",
    title: "Family",
    description: "Fun for all ages",
    icon: Users,
    image: "/happy-family-vacation-beach-kids-playing.jpg",
    gradient: "from-blue-500/80 to-cyan-600/80",
  },
  {
    id: "adventure",
    title: "Adventure",
    description: "Thrill-seeking experiences",
    icon: Compass,
    image: "/adventure-hiking-mountains-backpacker-scenic.jpg",
    gradient: "from-emerald-500/80 to-teal-600/80",
  },
  {
    id: "beach",
    title: "Beach",
    description: "Sun, sand & relaxation",
    icon: Umbrella,
    image: "/tropical-beach-palm-trees-crystal-clear-water.jpg",
    gradient: "from-amber-500/80 to-orange-600/80",
  },
]

export function TravelStyles() {
  const router = useRouter()

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary mb-2 uppercase tracking-wide">Choose Your Style</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance">
            How do you like to travel?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Select your travel style and we will curate the perfect destinations
          </p>
        </div>

        {/* Travel Style Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {travelStyles.map((style) => (
            <button
              key={style.id}
              onClick={() => router.push(`/explore?style=${style.id}`)}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={style.image || "/placeholder.svg"}
                alt={style.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${style.gradient}`} />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <style.icon className="w-7 h-7" />
                </div>
                <h3 className="font-semibold text-xl mb-1">{style.title}</h3>
                <p className="text-sm text-white/80">{style.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
