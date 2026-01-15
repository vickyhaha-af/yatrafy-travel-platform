"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Users, ArrowRight, ArrowLeft, Sparkles, Heart, Plane, Hotel, Camera } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface TripData {
  destination: string
  dates: string
  travelers: string
  budget: string
  interests: string[]
  tripType: string
}

const destinations = [
  { name: "Bali", emoji: "🌴", image: "/bali-rice-terraces-temple-sunrise-tropical-paradis.jpg" },
  { name: "Maldives", emoji: "🏝️", image: "/maldives-overwater-bungalow-crystal-clear-water.jpg" },
  { name: "Switzerland", emoji: "🏔️", image: "/swiss-alps-mountains.png" },
  { name: "Japan", emoji: "🗾", image: "/kyoto-bamboo-forest-traditional-temple.jpg" },
  { name: "Iceland", emoji: "🌋", image: "/adventure-hiking-mountains-backpacker-scenic.jpg" },
  { name: "Greece", emoji: "🏛️", image: "/aerial-view-of-santorini-greece-blue-domes-at-suns.jpg" },
]

const travelerOptions = [
  "1 Adult",
  "2 Adults", 
  "2 Adults, 1 Child",
  "2 Adults, 2 Children",
  "Group (5+)",
  "Solo Traveler",
  "Couple",
  "Family with Kids"
]

const budgetOptions = [
  { label: "Budget", range: "$$", description: "Smart spending, great experiences" },
  { label: "Moderate", range: "$$$", description: "Comfortable with some luxuries" },
  { label: "Luxury", range: "$$$$", description: "Premium experiences throughout" }
]

const interestOptions = [
  { icon: Camera, label: "Photography" },
  { icon: Heart, label: "Romance" },
  { icon: Plane, label: "Adventure" },
  { icon: Hotel, label: "Relaxation" },
  { icon: Sparkles, label: "Culture" },
  { icon: MapPin, label: "Nature" }
]

const tripTypes = [
  "Beach Vacation",
  "City Break", 
  "Adventure Trip",
  "Cultural Journey",
  "Wellness Retreat",
  "Food & Wine Tour"
]

export function GuidedTripPlanner() {
  const [step, setStep] = useState(1)
  const [tripData, setTripData] = useState<TripData>({
    destination: "",
    dates: "",
    travelers: "",
    budget: "",
    interests: [],
    tripType: ""
  })
  const router = useRouter()

  const updateTripData = (field: keyof TripData, value: any) => {
    setTripData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (step < 6) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleComplete = () => {
    const params = new URLSearchParams()
    Object.entries(tripData).forEach(([key, value]) => {
      if (value) params.set(key, Array.isArray(value) ? value.join(',') : value)
    })
    router.push(`/plan?${params.toString()}`)
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Where do you want to go?</h3>
              <p className="text-muted-foreground">Enter your dream destination</p>
            </div>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="e.g., Paris, Tokyo, New York..."
                value={tripData.destination}
                onChange={(e) => updateTripData('destination', e.target.value)}
                className="w-full p-4 rounded-xl border border-border bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-base"
              />
              
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-3">Popular suggestions:</p>
                <div className="flex flex-wrap gap-2">
                  {destinations.map((dest) => (
                    <button
                      key={dest.name}
                      onClick={() => updateTripData('destination', dest.name)}
                      className="px-3 py-1.5 rounded-full bg-secondary/70 text-secondary-foreground text-xs font-medium hover:bg-secondary transition-colors flex items-center gap-1.5"
                    >
                      <span>{dest.emoji}</span>
                      {dest.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">When are you traveling?</h3>
              <p className="text-muted-foreground">Select your travel dates</p>
            </div>
            
            <div className="space-y-3">
              <input
                type="date"
                onChange={(e) => updateTripData('dates', e.target.value)}
                className="w-full p-3 rounded-xl border border-border bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => updateTripData('dates', 'This Weekend')}
                  className={`p-3 rounded-xl border transition-all ${
                    tripData.dates === 'This Weekend' 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  This Weekend
                </button>
                <button
                  onClick={() => updateTripData('dates', 'Next Week')}
                  className={`p-3 rounded-xl border transition-all ${
                    tripData.dates === 'Next Week' 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  Next Week
                </button>
                <button
                  onClick={() => updateTripData('dates', 'Next Month')}
                  className={`p-3 rounded-xl border transition-all ${
                    tripData.dates === 'Next Month' 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  Next Month
                </button>
                <button
                  onClick={() => updateTripData('dates', 'Flexible')}
                  className={`p-3 rounded-xl border transition-all ${
                    tripData.dates === 'Flexible' 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  Flexible
                </button>
              </div>
            </div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Who's going?</h3>
              <p className="text-muted-foreground">Tell us about your travel group</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {travelerOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => updateTripData('travelers', option)}
                  className={`p-3 rounded-xl border transition-all ${
                    tripData.travelers === option 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        )

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">What's your budget?</h3>
              <p className="text-muted-foreground">Choose your spending preference</p>
            </div>
            
            <div className="space-y-3">
              {budgetOptions.map((option) => (
                <button
                  key={option.label}
                  onClick={() => updateTripData('budget', option.range)}
                  className={`w-full p-4 rounded-xl border transition-all text-left ${
                    tripData.budget === option.range 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{option.label}</span>
                    <span className="text-lg">{option.range}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">What interests you?</h3>
              <p className="text-muted-foreground">Select all that apply</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {interestOptions.map((interest) => (
                <button
                  key={interest.label}
                  onClick={() => {
                    const newInterests = tripData.interests.includes(interest.label)
                      ? tripData.interests.filter(i => i !== interest.label)
                      : [...tripData.interests, interest.label]
                    updateTripData('interests', newInterests)
                  }}
                  className={`p-3 rounded-xl border transition-all flex items-center gap-2 ${
                    tripData.interests.includes(interest.label) 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <interest.icon className="w-4 h-4" />
                  {interest.label}
                </button>
              ))}
            </div>
          </motion.div>
        )

      case 6:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plane className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">What type of trip?</h3>
              <p className="text-muted-foreground">Choose your travel style</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {tripTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => updateTripData('tripType', type)}
                  className={`p-3 rounded-xl border transition-all ${
                    tripData.tripType === type 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <div className="bg-card/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-border p-6 max-w-md mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">Step {step} of 6</span>
          <span className="text-sm font-medium text-primary">Planning Your Trip</span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2">
          <motion.div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            initial={{ width: "16.66%" }}
            animate={{ width: `${(step / 6) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[300px] mb-6">
        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={step === 1}
          className="flex-1"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        {step === 6 ? (
          <Button
            onClick={handleComplete}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Create My Trip
          </Button>
        ) : (
          <Button
            onClick={nextStep}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  )
}
