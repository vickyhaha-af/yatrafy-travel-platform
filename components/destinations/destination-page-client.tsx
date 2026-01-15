"use client"

import { useRouter } from "next/navigation"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  Clock,
  Users,
  MapPin,
  Calendar,
  Shield,
  Plane,
  Hotel,
  Utensils,
  Camera,
  ArrowRight,
  Heart,
  Share2,
  CheckCircle,
} from "lucide-react"

const destinationData: Record<
  string,
  {
    id: string
    name: string
    country: string
    image: string
    gallery: string[]
    price: number
    duration: string
    rating: number
    reviews: number
    description: string
    highlights: string[]
    included: string[]
    bestTime: string
    tags: string[]
  }
> = {
  bali: {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    image: "/bali-rice-terraces-temple-sunrise-tropical-paradis.jpg",
    gallery: [
      "/bali-temple-sunset.jpg",
      "/bali-rice-terraces.png",
      "/bali-beach.png",
      "/bali-waterfall.png",
    ],
    price: 899,
    duration: "7 nights",
    rating: 4.9,
    reviews: 2847,
    description:
      "Discover the magic of Bali - from ancient temples and emerald rice terraces to world-class beaches and vibrant culture. This island paradise offers something for every traveler.",
    highlights: [
      "Visit sacred Tanah Lot Temple at sunset",
      "Trek through Tegallalang Rice Terraces",
      "Sunrise hike to Mount Batur volcano",
      "Relax on pristine Seminyak beaches",
      "Experience traditional Balinese spa",
      "Explore Ubud Monkey Forest",
    ],
    included: [
      "7 nights luxury accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Guided temple tours",
      "Rice terrace experience",
      "24/7 Varan Shield protection",
    ],
    bestTime: "April - October (dry season)",
    tags: ["Beach", "Cultural", "Adventure", "Relaxation"],
  },
  maldives: {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    image: "/maldives-overwater-villa-crystal-blue-ocean-sunset.jpg",
    gallery: [
      "/maldives-overwater-villa.png",
      "/maldives-underwater-restaurant.jpg",
      "/maldives-sunset.png",
      "/maldives-snorkeling-coral.jpg",
    ],
    price: 2199,
    duration: "6 nights",
    rating: 5.0,
    reviews: 1923,
    description:
      "Experience ultimate luxury in the Maldives - crystal-clear waters, overwater villas, and pristine beaches create the perfect romantic escape or relaxation retreat.",
    highlights: [
      "Stay in iconic overwater villa",
      "Snorkel with manta rays",
      "Sunset dolphin cruise",
      "Underwater restaurant dining",
      "Private beach picnic",
      "Couples spa treatment",
    ],
    included: [
      "6 nights overwater villa",
      "All-inclusive meals",
      "Speedboat transfers",
      "Snorkeling equipment",
      "Sunset cruise",
      "24/7 Varan Shield protection",
    ],
    bestTime: "November - April (dry season)",
    tags: ["Luxury", "Beach", "Honeymoon", "Romantic"],
  },
  japan: {
    id: "japan",
    name: "Japan",
    country: "Japan",
    image: "/japan-kyoto-temple-cherry-blossom-spring-tradition.jpg",
    gallery: [
      "/tokyo-skyline-night.png",
      "/kyoto-bamboo-forest.jpg",
      "/mount-fuji-cherry-blossom.jpg",
      "/japanese-garden-zen.jpg",
    ],
    price: 1499,
    duration: "10 nights",
    rating: 4.9,
    reviews: 3156,
    description:
      "Journey through Japan's perfect blend of ancient tradition and cutting-edge modernity. From Tokyo's neon lights to Kyoto's serene temples, experience a culture like no other.",
    highlights: [
      "Explore vibrant Tokyo neighborhoods",
      "Visit ancient Kyoto temples",
      "See Mount Fuji at sunrise",
      "Experience traditional ryokan stay",
      "Walk through bamboo groves",
      "Taste authentic Japanese cuisine",
    ],
    included: [
      "10 nights mixed accommodation",
      "JR Rail Pass",
      "Airport transfers",
      "Guided city tours",
      "Traditional tea ceremony",
      "24/7 Varan Shield protection",
    ],
    bestTime: "March - May (spring) or October - November (autumn)",
    tags: ["Cultural", "Food", "Adventure", "Historic"],
  },
  switzerland: {
    id: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    image: "/switzerland-alps-mountains-lake-scenic-train-snow.jpg",
    gallery: [
      "/swiss-alps-mountains.png",
      "/switzerland-lake-lucerne.jpg",
      "/zermatt-matterhorn.jpg",
      "/swiss-chocolate-shop.jpg",
    ],
    price: 1899,
    duration: "8 nights",
    rating: 4.8,
    reviews: 1567,
    description:
      "Discover Switzerland's breathtaking Alpine scenery - majestic mountains, pristine lakes, and charming villages. The perfect destination for nature lovers and adventure seekers.",
    highlights: [
      "Scenic train through Swiss Alps",
      "Visit the Matterhorn",
      "Cruise on Lake Lucerne",
      "Explore charming Interlaken",
      "Swiss chocolate tasting",
      "Alpine hiking trails",
    ],
    included: [
      "8 nights hotel accommodation",
      "Swiss Travel Pass",
      "Mountain excursions",
      "Scenic train journeys",
      "Chocolate factory tour",
      "24/7 Varan Shield protection",
    ],
    bestTime: "June - September (summer) or December - March (skiing)",
    tags: ["Scenic", "Adventure", "Nature", "Luxury"],
  },
}

// Default fallback for other destinations
const defaultDestination = {
  id: "default",
  name: "Destination",
  country: "Country",
  image: "/diverse-travel-destinations.png",
  gallery: [],
  price: 999,
  duration: "7 nights",
  rating: 4.5,
  reviews: 500,
  description: "An amazing travel destination waiting to be explored.",
  highlights: ["Explore local culture", "Visit landmarks", "Try local cuisine"],
  included: ["Accommodation", "Transfers", "Some meals"],
  bestTime: "Year-round",
  tags: ["Adventure", "Cultural"],
}

interface DestinationPageClientProps {
  destinationId: string
}

export function DestinationPageClient({ destinationId }: DestinationPageClientProps) {
  const router = useRouter()
  const destination = destinationData[destinationId] || {
    ...defaultDestination,
    name: destinationId.charAt(0).toUpperCase() + destinationId.slice(1),
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px]">
        <img
          src={destination.image || "/placeholder.svg"}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              {destination.tags.map((tag) => (
                <Badge key={tag} className="bg-white/90 text-foreground">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-white mb-2">{destination.name}</h1>
            <div className="flex items-center gap-2 text-white/90 text-lg">
              <MapPin className="w-5 h-5" />
              <span>{destination.country}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold">{destination.rating}</span>
                  <span className="text-muted-foreground">({destination.reviews.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-5 h-5" />
                  <span>{destination.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-5 h-5" />
                  <span>Best: {destination.bestTime}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">About This Trip</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">{destination.description}</p>
              </div>

              {/* Highlights */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {destination.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What's Included */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-4">What&apos;s Included</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {destination.included.map((item, index) => {
                      const icons = [Hotel, Utensils, Plane, Camera, Shield, Users]
                      const Icon = icons[index % icons.length]
                      return (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <span className="text-foreground">{item}</span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Gallery */}
              {destination.gallery.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">Gallery</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {destination.gallery.map((img, index) => (
                      <div key={index} className="aspect-square rounded-xl overflow-hidden">
                        <img
                          src={img || "/placeholder.svg"}
                          alt={`${destination.name} gallery ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar - Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="shadow-xl border-border">
                  <CardContent className="p-6">
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-3xl font-bold text-foreground">${destination.price}</span>
                      <span className="text-muted-foreground">/ person</span>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="p-3 rounded-xl bg-secondary/50">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                          Duration
                        </label>
                        <p className="font-semibold text-foreground">{destination.duration}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-secondary/50">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                          Travelers
                        </label>
                        <p className="font-semibold text-foreground">2 Adults</p>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 h-auto text-base font-semibold rounded-xl shadow-lg group mb-3"
                      onClick={() => router.push(`/plan?destination=${destination.id}`)}
                    >
                      Plan This Trip
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 gap-2 bg-transparent">
                        <Heart className="w-4 h-4" />
                        Save
                      </Button>
                      <Button variant="outline" className="flex-1 gap-2 bg-transparent">
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                    </div>

                    <div className="mt-6 pt-6 border-t border-border">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Shield className="w-5 h-5 text-primary" />
                        <span>Protected by Varan Shield - 24/7 safety monitoring</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
