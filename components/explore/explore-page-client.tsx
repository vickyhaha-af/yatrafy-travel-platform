"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Heart, Star, Clock, Sparkles, Grid3X3, LayoutList, SlidersHorizontal } from "lucide-react"
import Link from "next/link"

const destinations = [
  {
    id: "bali",
    name: "Bali, Indonesia",
    image: "/bali-temple-rice-terraces-tropical-paradise.jpg",
    price: 899,
    duration: "7 nights",
    rating: 4.9,
    reviews: 2847,
    tags: ["Beach", "Cultural", "Trending"],
    styles: ["honeymoon", "adventure", "beach"],
    budget: "medium",
  },
  {
    id: "maldives",
    name: "Maldives",
    image: "/maldives-overwater-villa-blue-ocean.jpg",
    price: 2199,
    duration: "6 nights",
    rating: 5.0,
    reviews: 1923,
    tags: ["Luxury", "Beach", "Honeymoon"],
    styles: ["honeymoon", "beach"],
    budget: "luxury",
  },
  {
    id: "japan",
    name: "Japan",
    image: "/japan-tokyo-cherry-blossom-temple.jpg",
    price: 1499,
    duration: "10 nights",
    rating: 4.9,
    reviews: 3156,
    tags: ["Cultural", "Food", "Adventure"],
    styles: ["family", "adventure"],
    budget: "medium",
  },
  {
    id: "switzerland",
    name: "Switzerland",
    image: "/switzerland-alps-mountains-lake-scenic.jpg",
    price: 1899,
    duration: "8 nights",
    rating: 4.8,
    reviews: 1567,
    tags: ["Scenic", "Adventure", "Nature"],
    styles: ["family", "adventure"],
    budget: "luxury",
  },
  {
    id: "thailand",
    name: "Thailand",
    image: "/placeholder.svg?height=400&width=600",
    price: 649,
    duration: "7 nights",
    rating: 4.7,
    reviews: 4521,
    tags: ["Budget", "Beach", "Cultural"],
    styles: ["beach", "adventure", "family"],
    budget: "budget",
  },
  {
    id: "greece",
    name: "Greece",
    image: "/placeholder.svg?height=400&width=600",
    price: 1299,
    duration: "8 nights",
    rating: 4.8,
    reviews: 2134,
    tags: ["Romantic", "Beach", "Historical"],
    styles: ["honeymoon", "beach"],
    budget: "medium",
  },
  {
    id: "iceland",
    name: "Iceland",
    image: "/placeholder.svg?height=400&width=600",
    price: 1799,
    duration: "6 nights",
    rating: 4.9,
    reviews: 987,
    tags: ["Adventure", "Nature", "Unique"],
    styles: ["adventure"],
    budget: "luxury",
  },
  {
    id: "morocco",
    name: "Morocco",
    image: "/placeholder.svg?height=400&width=600",
    price: 799,
    duration: "5 nights",
    rating: 4.6,
    reviews: 1456,
    tags: ["Cultural", "Exotic", "Budget"],
    styles: ["adventure", "family"],
    budget: "budget",
  },
]

const styleFilters = [
  { id: "all", label: "All Styles" },
  { id: "honeymoon", label: "Honeymoon" },
  { id: "family", label: "Family" },
  { id: "adventure", label: "Adventure" },
  { id: "beach", label: "Beach" },
]

const budgetFilters = [
  { id: "all", label: "All Budgets" },
  { id: "budget", label: "Budget ($)" },
  { id: "medium", label: "Mid-Range ($$)" },
  { id: "luxury", label: "Luxury ($$$)" },
]

export function ExplorePageClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialStyle = searchParams.get("style") || "all"

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStyle, setSelectedStyle] = useState(initialStyle)
  const [selectedBudget, setSelectedBudget] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  const filteredDestinations = destinations.filter((dest) => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStyle = selectedStyle === "all" || dest.styles.includes(selectedStyle)
    const matchesBudget = selectedBudget === "all" || dest.budget === selectedBudget
    return matchesSearch && matchesStyle && matchesBudget
  })

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-8 bg-gradient-to-b from-secondary/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">Explore Destinations</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover incredible places around the world. Filter by your travel style to find the perfect match.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-sm"
              />
            </div>
          </div>

          {/* Travel Tinder CTA */}
          <div className="flex justify-center mb-8">
            <Link href="/discover">
              <Button
                size="lg"
                className="rounded-full bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white gap-2 shadow-lg"
              >
                <Heart className="w-5 h-5" />
                Can&apos;t decide? Try Travel Tinder
                <Sparkles className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            {/* Style Filters */}
            <div className="flex flex-wrap gap-2">
              {styleFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedStyle(filter.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedStyle === filter.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {/* View Controls */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
              <div className="flex border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-secondary" : "hover:bg-secondary/50"}`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-secondary" : "hover:bg-secondary/50"}`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Extended Filters */}
          {showFilters && (
            <div className="bg-card rounded-xl border border-border p-4 mb-8 animate-in slide-in-from-top-2">
              <div className="flex flex-wrap gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Budget</label>
                  <div className="flex gap-2">
                    {budgetFilters.map((filter) => (
                      <button
                        key={filter.id}
                        onClick={() => setSelectedBudget(filter.id)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                          selectedBudget === filter.id
                            ? "bg-primary/10 text-primary border border-primary/30"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {filter.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-6">Showing {filteredDestinations.length} destinations</p>

          {/* Destinations Grid */}
          <div
            className={
              viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"
            }
          >
            {filteredDestinations.map((dest) => (
              <Card
                key={dest.id}
                className={`group overflow-hidden border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300 cursor-pointer ${
                  viewMode === "list" ? "flex flex-row" : ""
                }`}
                onClick={() => router.push(`/destinations/${dest.id}`)}
              >
                <div
                  className={`relative overflow-hidden ${viewMode === "list" ? "w-48 flex-shrink-0" : "aspect-[4/3]"}`}
                >
                  <img
                    src={dest.image || "/placeholder.svg"}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  {viewMode === "grid" && (
                    <div className="absolute bottom-3 left-3">
                      <h3 className="font-semibold text-white text-lg">{dest.name}</h3>
                    </div>
                  )}
                </div>
                <div className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-between" : ""}`}>
                  {viewMode === "list" && (
                    <div>
                      <h3 className="font-semibold text-foreground text-xl mb-2">{dest.name}</h3>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {dest.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-semibold">{dest.rating}</span>
                      <span className="text-sm text-muted-foreground">({dest.reviews.toLocaleString()})</span>
                    </div>
                    <span className="font-semibold text-primary">From ${dest.price}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {dest.duration}
                    </span>
                  </div>
                  {viewMode === "grid" && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {dest.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground mb-4">No destinations match your filters</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedStyle("all")
                  setSelectedBudget("all")
                  setSearchQuery("")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
