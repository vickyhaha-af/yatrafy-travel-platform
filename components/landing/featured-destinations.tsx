"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Star, Clock, Users } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const destinations = [
  {
    id: "bali",
    name: "Bali, Indonesia",
    image: "/bali-rice-terraces-temple-sunrise-tropical-paradis.jpg",
    price: "From $899",
    duration: "7 nights",
    rating: 4.9,
    reviews: 2847,
    tag: "Trending",
    tagColor: "bg-orange-500 text-white",
    travelers: "12.5K booked",
  },
  {
    id: "maldives",
    name: "Maldives",
    image: "/maldives-overwater-villa-crystal-blue-ocean-sunset.jpg",
    price: "From $2,199",
    duration: "6 nights",
    rating: 5.0,
    reviews: 1923,
    tag: "Honeymoon",
    tagColor: "bg-pink-500 text-white",
    travelers: "8.2K booked",
  },
  {
    id: "japan",
    name: "Japan",
    image: "/japan-kyoto-temple-cherry-blossom-spring-tradition.jpg",
    price: "From $1,499",
    duration: "10 nights",
    rating: 4.9,
    reviews: 3156,
    tag: "Cultural",
    tagColor: "bg-primary text-primary-foreground",
    travelers: "15.8K booked",
  },
  {
    id: "switzerland",
    name: "Switzerland",
    image: "/switzerland-alps-mountains-lake-scenic-train-snow.jpg",
    price: "From $1,899",
    duration: "8 nights",
    rating: 4.8,
    reviews: 1567,
    tag: "Scenic",
    tagColor: "bg-emerald-500 text-white",
    travelers: "6.4K booked",
  },
]

export function FeaturedDestinations() {
  const router = useRouter()

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-primary mb-2 uppercase tracking-wide">Popular Destinations</p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-2 text-balance">
              Where travelers are heading
            </h2>
            <p className="text-muted-foreground text-lg">Handpicked experiences curated by AI and travel experts</p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all group"
          >
            View all destinations
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <Card
              key={dest.id}
              className="group overflow-hidden border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300 cursor-pointer h-full"
              onClick={() => router.push(`/destinations/${dest.id}`)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dest.image || "/placeholder.svg"}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <Badge className={`absolute top-3 left-3 ${dest.tagColor} shadow-lg`}>{dest.tag}</Badge>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-semibold text-white text-lg mb-1">{dest.name}</h3>
                  <div className="flex items-center gap-2 text-white/90 text-sm">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{dest.duration}</span>
                    <span className="text-white/50">•</span>
                    <span className="font-semibold">{dest.price}</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold text-foreground">{dest.rating}</span>
                    <span className="text-sm text-muted-foreground">({dest.reviews.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="w-3.5 h-3.5" />
                    <span>{dest.travelers}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
