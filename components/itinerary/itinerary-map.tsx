"use client"

import type { Activity } from "./itinerary-builder"
import { Maximize2, Minimize2, MapPin, Navigation } from "lucide-react"

interface ItineraryMapProps {
  activities: Activity[]
  selectedActivity: Activity | null
  onActivitySelect: (activity: Activity) => void
  isExpanded: boolean
  onToggle: () => void
}

export function ItineraryMap({
  activities,
  selectedActivity,
  onActivitySelect,
  isExpanded,
  onToggle,
}: ItineraryMapProps) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-primary/5 to-secondary/30">
      {/* Map Placeholder */}
      <div className="absolute inset-0">
        <img src="/bali-map-terrain-green-with-location-pins.jpg" alt="Map of Bali" className="w-full h-full object-cover opacity-50" />
      </div>

      {/* Map Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center p-6 bg-card/90 backdrop-blur-sm rounded-2xl shadow-lg border border-border">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-1">Interactive Map</h3>
          <p className="text-sm text-muted-foreground mb-3">{activities.length} locations in Bali</p>
          <div className="flex items-center justify-center gap-2 text-xs text-primary">
            <Navigation className="w-4 h-4" />
            <span>Click activities to see on map</span>
          </div>
        </div>
      </div>

      {/* Activity Markers Preview */}
      <div className="absolute bottom-4 left-4 right-4 z-10">
        <div className="bg-card/95 backdrop-blur-sm rounded-xl p-4 border border-border shadow-lg">
          <p className="text-xs font-medium text-muted-foreground mb-3">Trip locations:</p>
          <div className="flex flex-wrap gap-2">
            {activities.slice(0, 6).map((activity, index) => (
              <button
                key={activity.id}
                onClick={() => onActivitySelect(activity)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  selectedActivity?.id === activity.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary/80 text-secondary-foreground hover:bg-secondary"
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="truncate max-w-[120px]">{activity.title.split(" ").slice(0, 3).join(" ")}</span>
              </button>
            ))}
            {activities.length > 6 && (
              <span className="px-3 py-2 text-xs text-muted-foreground">+{activities.length - 6} more</span>
            )}
          </div>
        </div>
      </div>

      {/* Expand/Collapse Button */}
      <button
        onClick={onToggle}
        className="absolute top-4 right-4 z-10 p-2.5 rounded-xl bg-card border border-border shadow-lg hover:bg-secondary transition-colors"
        aria-label={isExpanded ? "Minimize map" : "Maximize map"}
      >
        {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
      </button>
    </div>
  )
}
