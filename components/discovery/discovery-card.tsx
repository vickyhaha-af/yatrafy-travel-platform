"use client"

import type React from "react"
import type { Destination } from "./discovery-swiper"
import { Badge } from "@/components/ui/badge"
import { MapPin, DollarSign, Users, Info } from "lucide-react"
import { useRef, useState } from "react"

interface DiscoveryCardProps {
  destination: Destination
  onSwipe: (direction: "left" | "right") => void
}

export function DiscoveryCard({ destination, onSwipe }: DiscoveryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const startX = useRef(0)
  const currentX = useRef(0)
  const [showDetails, setShowDetails] = useState(false)

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    currentX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const diff = currentX.current - startX.current
    if (Math.abs(diff) > 100) {
      onSwipe(diff > 0 ? "right" : "left")
    }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    startX.current = e.clientX
  }

  const handleMouseUp = (e: React.MouseEvent) => {
    const diff = e.clientX - startX.current
    if (Math.abs(diff) > 100) {
      onSwipe(diff > 0 ? "right" : "left")
    }
  }

  return (
    <div
      ref={cardRef}
      className="w-full h-full rounded-3xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing select-none bg-card"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Image */}
      <div className="relative w-full h-full">
        <img
          src={destination.image || "/placeholder.svg"}
          alt={destination.name}
          className="w-full h-full object-cover"
          draggable={false}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* Top Info */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <Badge className="bg-white/90 text-foreground backdrop-blur-sm shadow-lg px-3 py-1.5">
            <DollarSign className="w-3.5 h-3.5 mr-1 text-primary" />
            <span className="font-semibold">{destination.budget}</span>
          </Badge>

          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowDetails(!showDetails)
            }}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          {/* Vibe Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {destination.vibe.map((v) => (
              <Badge
                key={v}
                variant="secondary"
                className="bg-white/20 text-white border-0 backdrop-blur-sm text-xs px-3 py-1"
              >
                {v}
              </Badge>
            ))}
          </div>

          {/* Name & Location */}
          <h2 className="font-serif text-4xl font-semibold mb-2 text-balance">{destination.name}</h2>
          <div className="flex items-center gap-2 text-white/90 mb-4">
            <MapPin className="w-4 h-4" />
            <span className="text-lg">{destination.country}</span>
          </div>

          {/* Description */}
          <p className="text-white/90 text-base leading-relaxed mb-4">{destination.description}</p>

          {/* Best For */}
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Users className="w-4 h-4" />
            <span>Best for: {destination.bestFor}</span>
          </div>

          {/* Swipe Hint */}
          <div className="flex items-center justify-center gap-8 mt-6 pt-4 border-t border-white/20">
            <div className="flex items-center gap-2 text-red-300">
              <span className="text-xs">Swipe left</span>
              <span className="text-lg">Pass</span>
            </div>
            <div className="w-px h-6 bg-white/30" />
            <div className="flex items-center gap-2 text-green-300">
              <span className="text-lg">Like</span>
              <span className="text-xs">Swipe right</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
