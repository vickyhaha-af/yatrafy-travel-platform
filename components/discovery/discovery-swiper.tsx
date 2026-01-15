"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { DiscoveryCard } from "./discovery-card"
import { DiscoveryHeader } from "./discovery-header"
import { DiscoveryControls } from "./discovery-controls"
import { DiscoveryResults } from "./discovery-results"
import { AnimatePresence, motion } from "framer-motion"

export interface Destination {
  id: number
  name: string
  country: string
  image: string
  vibe: string[]
  budget: string
  bestFor: string
  description: string
  slug: string
}

const destinations: Destination[] = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    image: "/bali-rice-terraces-temple-sunrise-tropical-paradis.jpg",
    vibe: ["Spiritual", "Adventure", "Relaxation"],
    budget: "$$",
    bestFor: "Couples, Solo Travelers",
    description: "Mystical temples, emerald rice terraces, and world-class surf beaches",
    slug: "bali",
  },
  {
    id: 2,
    name: "Reykjavik",
    country: "Iceland",
    image: "/adventure-hiking-mountains-backpacker-scenic.jpg",
    vibe: ["Adventure", "Nature", "Unique"],
    budget: "$$$",
    bestFor: "Adventure Seekers, Photographers",
    description: "Northern lights, geysers, and otherworldly volcanic landscapes",
    slug: "iceland",
  },
  {
    id: 3,
    name: "Marrakech",
    country: "Morocco",
    image: "/placeholder.svg?height=600&width=400",
    vibe: ["Cultural", "Exotic", "Vibrant"],
    budget: "$$",
    bestFor: "Culture Enthusiasts, Foodies",
    description: "Vibrant souks, ancient medinas, and aromatic spice markets",
    slug: "morocco",
  },
  {
    id: 4,
    name: "Kyoto",
    country: "Japan",
    image: "/kyoto-bamboo-forest-traditional-temple.jpg",
    vibe: ["Cultural", "Peaceful", "Historic"],
    budget: "$$$",
    bestFor: "Culture Lovers, History Buffs",
    description: "Ancient temples, serene bamboo groves, and timeless traditions",
    slug: "japan",
  },
  {
    id: 5,
    name: "Amalfi Coast",
    country: "Italy",
    image: "/santorini-white-buildings-blue-domes-sunset.jpg",
    vibe: ["Romantic", "Luxurious", "Scenic"],
    budget: "$$$$",
    bestFor: "Couples, Luxury Travelers",
    description: "Dramatic cliffs, pastel villages, and Mediterranean charm",
    slug: "italy",
  },
  {
    id: 6,
    name: "Queenstown",
    country: "New Zealand",
    image: "/swiss-alps-mountains.png",
    vibe: ["Adventure", "Nature", "Thrilling"],
    budget: "$$$",
    bestFor: "Thrill Seekers, Nature Lovers",
    description: "Bungee jumping, stunning fjords, and adrenaline-pumping adventures",
    slug: "new-zealand",
  },
  {
    id: 7,
    name: "Santorini",
    country: "Greece",
    image: "/aerial-view-of-santorini-greece-blue-domes-at-suns.jpg",
    vibe: ["Romantic", "Scenic", "Relaxation"],
    budget: "$$$",
    bestFor: "Honeymooners, Photographers",
    description: "Iconic blue domes, breathtaking sunsets, and volcanic beauty",
    slug: "greece",
  },
  {
    id: 8,
    name: "Patagonia",
    country: "Argentina/Chile",
    image: "/zermatt-matterhorn.jpg",
    vibe: ["Adventure", "Wilderness", "Epic"],
    budget: "$$$",
    bestFor: "Hikers, Nature Enthusiasts",
    description: "Towering glaciers, pristine wilderness, and untamed landscapes",
    slug: "patagonia",
  },
]

export function DiscoverySwiper() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [likedDestinations, setLikedDestinations] = useState<Destination[]>([])
  const [passedDestinations, setPassedDestinations] = useState<Destination[]>([])
  const [direction, setDirection] = useState<"left" | "right" | null>(null)
  const [isComplete, setIsComplete] = useState(false)

  const currentDestination = destinations[currentIndex]

  const handleSwipe = useCallback(
    (swipeDirection: "left" | "right") => {
      if (currentIndex >= destinations.length) return

      setDirection(swipeDirection)

      setTimeout(() => {
        if (swipeDirection === "right") {
          setLikedDestinations((prev) => [...prev, currentDestination])
        } else {
          setPassedDestinations((prev) => [...prev, currentDestination])
        }

        if (currentIndex === destinations.length - 1) {
          setIsComplete(true)
        } else {
          setCurrentIndex((prev) => prev + 1)
        }
        setDirection(null)
      }, 300)
    },
    [currentIndex, currentDestination],
  )

  const handleLike = () => handleSwipe("right")
  const handlePass = () => handleSwipe("left")

  const handleReset = () => {
    setCurrentIndex(0)
    setLikedDestinations([])
    setPassedDestinations([])
    setIsComplete(false)
    setDirection(null)
  }

  const handleGoHome = () => {
    router.push("/")
  }

  if (isComplete) {
    return <DiscoveryResults likedDestinations={likedDestinations} onReset={handleReset} />
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-background to-secondary/30">
      <DiscoveryHeader
        currentIndex={currentIndex}
        total={destinations.length}
        likedCount={likedDestinations.length}
        onBack={handleGoHome}
      />

      <div className="flex-1 flex items-center justify-center px-4 py-6">
        <div className="relative w-full max-w-sm aspect-[3/4]">
          {/* Stack Preview Cards */}
          {currentIndex < destinations.length - 1 && (
            <div className="absolute inset-2 rounded-3xl bg-card shadow-lg opacity-60 transform scale-95" />
          )}
          {currentIndex < destinations.length - 2 && (
            <div className="absolute inset-4 rounded-3xl bg-card shadow-md opacity-40 transform scale-90" />
          )}

          <AnimatePresence>
            {currentDestination && (
              <motion.div
                key={currentDestination.id}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  x: direction === "left" ? -350 : direction === "right" ? 350 : 0,
                  rotate: direction === "left" ? -20 : direction === "right" ? 20 : 0,
                }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <DiscoveryCard destination={currentDestination} onSwipe={handleSwipe} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Swipe Indicators */}
          <AnimatePresence>
            {direction === "right" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -12 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                exit={{ opacity: 0 }}
                className="absolute top-8 left-8 z-20 px-6 py-3 rounded-xl border-4 border-green-500 bg-green-500/20 backdrop-blur-sm"
              >
                <span className="text-green-500 font-bold text-3xl">LIKE</span>
              </motion.div>
            )}
            {direction === "left" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: 12 }}
                animate={{ opacity: 1, scale: 1, rotate: 12 }}
                exit={{ opacity: 0 }}
                className="absolute top-8 right-8 z-20 px-6 py-3 rounded-xl border-4 border-red-500 bg-red-500/20 backdrop-blur-sm"
              >
                <span className="text-red-500 font-bold text-3xl">PASS</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <DiscoveryControls onPass={handlePass} onLike={handleLike} />
    </div>
  )
}
