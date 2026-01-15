"use client"

import { useState } from "react"
import { ItineraryHeader } from "./itinerary-header"
import { ItineraryChat } from "./itinerary-chat"
import { ItineraryTimeline } from "./itinerary-timeline"
import { ItineraryMap } from "./itinerary-map"
import { TripCart } from "./trip-cart"
import { ContextChips } from "./context-chips"
import { VaranShield } from "./varan-shield"
import { VaranShieldButton } from "./varan-shield-button"
import { ActivityEditor } from "./activity-editor"

export interface Activity {
  id: string
  day: number
  time: string
  title: string
  description: string
  location: string
  coordinates: { lat: number; lng: number }
  duration: string
  price: number
  type: "activity" | "restaurant" | "hotel" | "transport"
  image?: string
  isBooked?: boolean
}

export interface TripData {
  destination: string
  dates: { start: string; end: string }
  travelers: number
  budget: string
  activities: Activity[]
}

const initialTripData: TripData = {
  destination: "Bali, Indonesia",
  dates: { start: "2026-03-15", end: "2026-03-22" },
  travelers: 2,
  budget: "$3,000",
  activities: [
    {
      id: "1",
      day: 1,
      time: "14:00",
      title: "Check-in at Ubud Luxury Villa",
      description: "Private villa with infinity pool overlooking rice terraces",
      location: "Ubud, Bali",
      coordinates: { lat: -8.5069, lng: 115.2624 },
      duration: "All day",
      price: 280,
      type: "hotel",
      image: "/bali-rice-terraces.png",
      isBooked: false,
    },
    {
      id: "2",
      day: 1,
      time: "18:00",
      title: "Sunset at Tegallalang Rice Terraces",
      description: "Iconic UNESCO rice terraces with stunning sunset views",
      location: "Tegallalang, Ubud",
      coordinates: { lat: -8.4312, lng: 115.2792 },
      duration: "2 hours",
      price: 15,
      type: "activity",
      image: "/bali-rice-terraces.png",
      isBooked: false,
    },
    {
      id: "3",
      day: 2,
      time: "05:30",
      title: "Mount Batur Sunrise Trek",
      description: "Guided hike to volcanic summit for breathtaking sunrise",
      location: "Mount Batur, Kintamani",
      coordinates: { lat: -8.2422, lng: 115.3754 },
      duration: "6 hours",
      price: 65,
      type: "activity",
      image: "/adventure-hiking-mountains-backpacker-scenic.jpg",
      isBooked: false,
    },
    {
      id: "4",
      day: 2,
      time: "14:00",
      title: "Tirta Empul Temple Purification",
      description: "Sacred water temple experience with traditional purification ritual",
      location: "Tampaksiring, Bali",
      coordinates: { lat: -8.4156, lng: 115.3157 },
      duration: "2 hours",
      price: 25,
      type: "activity",
      image: "/bali-temple-sunset.jpg",
      isBooked: false,
    },
    {
      id: "5",
      day: 2,
      time: "19:30",
      title: "Dinner at Locavore",
      description: "Award-winning farm-to-table restaurant featuring local ingredients",
      location: "Ubud, Bali",
      coordinates: { lat: -8.5053, lng: 115.2627 },
      duration: "2.5 hours",
      price: 150,
      type: "restaurant",
      image: "/fine-dining-restaurant-bali.jpg",
      isBooked: false,
    },
    {
      id: "6",
      day: 3,
      time: "09:00",
      title: "Ubud Monkey Forest",
      description: "Sacred sanctuary with ancient temples and playful macaques",
      location: "Ubud, Bali",
      coordinates: { lat: -8.5195, lng: 115.2587 },
      duration: "2 hours",
      price: 10,
      type: "activity",
      image: "/ubud-monkey-forest-bali.jpg",
      isBooked: false,
    },
  ],
}

export function ItineraryBuilder() {
  const [tripData, setTripData] = useState<TripData>(initialTripData)
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null)
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null)
  const [isChatExpanded, setIsChatExpanded] = useState(true)
  const [isMapExpanded, setIsMapExpanded] = useState(false)
  const [isVaranShieldOpen, setIsVaranShieldOpen] = useState(false)

  const handleActivitySelect = (activity: Activity) => {
    setSelectedActivity(activity)
  }

  const handleEditActivity = (activity: Activity) => {
    setEditingActivity(activity)
    setSelectedActivity(activity)
  }

  const handleBookActivity = (activityId: string) => {
    setTripData((prev) => ({
      ...prev,
      activities: prev.activities.map((a) => (a.id === activityId ? { ...a, isBooked: true } : a)),
    }))
  }

  const handleRemoveActivity = (activityId: string) => {
    setTripData((prev) => ({
      ...prev,
      activities: prev.activities.filter((a) => a.id !== activityId),
    }))
    if (editingActivity?.id === activityId) {
      setEditingActivity(null)
    }
  }

  const handleUpdateActivity = (updatedActivity: Activity) => {
    setTripData((prev) => ({
      ...prev,
      activities: prev.activities.map((a) => (a.id === updatedActivity.id ? updatedActivity : a)),
    }))
    setEditingActivity(null)
  }

  const handleReplaceActivity = (oldId: string, newActivity: Activity) => {
    setTripData((prev) => ({
      ...prev,
      activities: prev.activities.map((a) => (a.id === oldId ? { ...newActivity, id: oldId } : a)),
    }))
    setEditingActivity(null)
  }

  const handleContextAction = (action: string) => {
    // Simulate AI updating the itinerary based on action
    const responses: Record<string, string> = {
      make_adventurous: "Adding more adventurous activities to your itinerary...",
      add_beach: "Finding the best beaches near your locations...",
      find_restaurants: "Discovering highly-rated local restaurants...",
      more_outdoor: "Adding outdoor experiences to your trip...",
      add_romantic: "Including romantic experiences for couples...",
      optimize: "Optimizing your schedule for better flow...",
    }
    console.log("[v0] Context action:", action, responses[action])
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <ItineraryHeader tripData={tripData} />

      <div className="fixed top-20 right-4 z-40">
        <VaranShieldButton unreadCount={2} onClick={() => setIsVaranShieldOpen(true)} />
      </div>

      {/* Main Content - Split Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Chat + Timeline */}
        <div
          className={`flex flex-col ${isMapExpanded ? "hidden lg:flex lg:w-1/2" : "w-full lg:w-3/5"} border-r border-border transition-all duration-300`}
        >
          {/* Context Chips */}
          {tripData.activities.length > 0 && <ContextChips onAction={handleContextAction} />}

          {/* Chat Section */}
          <div className={`${isChatExpanded ? "h-72" : "h-14"} transition-all duration-300 border-b border-border`}>
            <ItineraryChat
              tripData={tripData}
              isExpanded={isChatExpanded}
              onToggle={() => setIsChatExpanded(!isChatExpanded)}
            />
          </div>

          {/* Timeline Section */}
          <div className="flex-1 overflow-y-auto">
            <ItineraryTimeline
              activities={tripData.activities}
              selectedActivity={selectedActivity}
              editingActivity={editingActivity}
              onActivitySelect={handleActivitySelect}
              onEditActivity={handleEditActivity}
              onRemoveActivity={handleRemoveActivity}
            />
          </div>
        </div>

        {/* Right Panel: Editor / Map / Cart */}
        <div className={`flex flex-col ${isMapExpanded ? "w-full" : "hidden lg:flex lg:w-2/5"}`}>
          {/* Activity Editor (shows when editing) */}
          {editingActivity && (
            <div className="border-b border-border">
              <ActivityEditor
                activity={editingActivity}
                onUpdate={handleUpdateActivity}
                onReplace={(newActivity) => handleReplaceActivity(editingActivity.id, newActivity)}
                onClose={() => setEditingActivity(null)}
              />
            </div>
          )}

          {/* Map Section */}
          <div className="flex-1 relative">
            <ItineraryMap
              activities={tripData.activities}
              selectedActivity={selectedActivity}
              onActivitySelect={handleActivitySelect}
              isExpanded={isMapExpanded}
              onToggle={() => setIsMapExpanded(!isMapExpanded)}
            />
          </div>

          {/* Trip Cart */}
          <div className="h-auto max-h-72 border-t border-border overflow-y-auto">
            <TripCart
              activities={tripData.activities}
              onBookActivity={handleBookActivity}
              onRemoveActivity={handleRemoveActivity}
            />
          </div>
        </div>
      </div>

      {/* Mobile Toggle */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
        <button
          onClick={() => setIsMapExpanded(!isMapExpanded)}
          className="px-6 py-3 rounded-full bg-primary text-primary-foreground shadow-xl text-sm font-medium"
        >
          {isMapExpanded ? "Show Itinerary" : "Show Map"}
        </button>
      </div>

      <VaranShield isOpen={isVaranShieldOpen} onClose={() => setIsVaranShieldOpen(false)} />
    </div>
  )
}
