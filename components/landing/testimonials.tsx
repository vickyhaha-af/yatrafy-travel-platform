"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote, Play } from "lucide-react"
import { useState } from "react"

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, India",
    avatar: "/images/testimonials/aisha-patel.png",
    quote:
      "Yatrafy planned our honeymoon to Maldives perfectly. The AI suggested hidden beaches we never would have found on our own!",
    rating: 5,
    trip: "Maldives Honeymoon",
    video: true,
  },
  {
    id: 2,
    name: "James Chen",
    location: "Singapore",
    avatar: "/asian-man-professional-headshot-smiling.jpg",
    quote: "The Varan Shield feature saved our trip when a typhoon hit. Got us rebooked instantly with no extra cost.",
    rating: 5,
    trip: "Japan Adventure",
    video: false,
  },
  {
    id: 3,
    name: "Sarah Williams",
    location: "London, UK",
    avatar: "/british-woman-blonde-professional-headshot.jpg",
    quote: "I pasted an Instagram reel of Santorini and within minutes had a complete 7-day itinerary. Absolute magic!",
    rating: 5,
    trip: "Greece Island Hopping",
    video: true,
  },
]

const stats = [
  { value: "50K+", label: "Trips Planned" },
  { value: "4.9", label: "Average Rating" },
  { value: "98%", label: "Would Recommend" },
]

export function Testimonials() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null)

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary mb-2 uppercase tracking-wide">Testimonials</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance">
            Loved by travelers worldwide
          </h2>
          <p className="text-muted-foreground text-lg">Join thousands who discovered their perfect trip with Yatrafy</p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12 pb-12 border-b border-border">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-foreground">{stat.value}</p>
              <p className="text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="border-border bg-card hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
            >
              <CardContent className="p-6">
                {/* Video Thumbnail (if applicable) */}
                {testimonial.video && (
                  <div
                    className="relative aspect-video rounded-xl overflow-hidden mb-4 cursor-pointer"
                    onClick={() => setActiveVideo(testimonial.id)}
                  >
                    <img
                      src={testimonial.trip === "Maldives Honeymoon" ? "/maldives-overwater-bungalow-crystal-clear-water.jpg" :
                           testimonial.trip === "Japan Adventure" ? "/kyoto-bamboo-forest-traditional-temple.jpg" :
                           "/aerial-view-of-santorini-greece-blue-domes-at-suns.jpg"}
                      alt={`${testimonial.name}'s trip`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                        <Play className="w-6 h-6 text-foreground fill-foreground ml-1" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Quote Icon */}
                {!testimonial.video && <Quote className="w-8 h-8 text-primary/20 mb-4" />}

                {/* Quote */}
                <p className="text-foreground leading-relaxed mb-5 text-[15px]">&quot;{testimonial.quote}&quot;</p>

                {/* Rating */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-border"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>

                {/* Trip Tag */}
                <div className="mt-4 pt-4 border-t border-border">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {testimonial.trip}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
