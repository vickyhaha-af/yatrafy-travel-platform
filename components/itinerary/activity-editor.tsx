"use client"
import { useState, useRef, useEffect } from "react"
import type { Activity } from "./itinerary-builder"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  X,
  Sparkles,
  Send,
  Clock,
  MapPin,
  DollarSign,
  RefreshCw,
  Check,
  Wand2,
  Sun,
  Utensils,
  Mountain,
  Camera,
} from "lucide-react"

interface ActivityEditorProps {
  activity: Activity
  onUpdate: (activity: Activity) => void
  onReplace: (newActivity: Activity) => void
  onClose: () => void
}

interface AISuggestion {
  id: string
  title: string
  description: string
  duration: string
  price: number
  reason: string
}

const quickPrompts = [
  { icon: Sun, label: "Make it earlier", prompt: "Move this activity to earlier in the day" },
  { icon: Mountain, label: "More adventurous", prompt: "Suggest a more adventurous alternative" },
  { icon: Utensils, label: "Add food nearby", prompt: "Add a restaurant recommendation nearby" },
  { icon: Camera, label: "Better photo spots", prompt: "Find alternatives with better photo opportunities" },
]

export function ActivityEditor({ activity, onUpdate, onReplace, onClose }: ActivityEditorProps) {
  const [prompt, setPrompt] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([])
  const [editMode, setEditMode] = useState(false)
  const [editedActivity, setEditedActivity] = useState(activity)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setEditedActivity(activity)
    setSuggestions([])
  }, [activity])

  const handleAskAI = async (customPrompt?: string) => {
    const finalPrompt = customPrompt || prompt
    if (!finalPrompt.trim()) return

    setIsLoading(true)
    setSuggestions([])

    // Simulate AI response with contextual suggestions
    setTimeout(() => {
      const mockSuggestions = generateMockSuggestions(finalPrompt, activity)
      setSuggestions(mockSuggestions)
      setIsLoading(false)
      setPrompt("")
    }, 1500)
  }

  const generateMockSuggestions = (prompt: string, currentActivity: Activity): AISuggestion[] => {
    const lowerPrompt = prompt.toLowerCase()

    if (lowerPrompt.includes("earlier") || lowerPrompt.includes("morning")) {
      return [
        {
          id: "sug-1",
          title: currentActivity.title,
          description: currentActivity.description,
          duration: currentActivity.duration,
          price: currentActivity.price,
          reason: "Moved to 7:00 AM for cooler weather and fewer crowds",
        },
      ]
    }

    if (lowerPrompt.includes("adventurous") || lowerPrompt.includes("adventure")) {
      return [
        {
          id: "sug-1",
          title: "White Water Rafting - Ayung River",
          description: "Thrilling Class II-III rapids through stunning river gorge with jungle scenery",
          duration: "4 hours",
          price: 85,
          reason: "High-adrenaline alternative with beautiful scenery",
        },
        {
          id: "sug-2",
          title: "ATV Quad Bike Adventure",
          description: "Off-road adventure through rice paddies, villages, and jungle trails",
          duration: "3 hours",
          price: 65,
          reason: "Exciting way to explore Bali's countryside",
        },
      ]
    }

    if (lowerPrompt.includes("food") || lowerPrompt.includes("restaurant") || lowerPrompt.includes("eat")) {
      return [
        {
          id: "sug-1",
          title: "Warung Babi Guling Ibu Oka",
          description: "Famous local spot for traditional Balinese roast suckling pig",
          duration: "1.5 hours",
          price: 25,
          reason: "Highly rated authentic Balinese cuisine, 10 min from your location",
        },
        {
          id: "sug-2",
          title: "Cafe Wayan & Bakery",
          description: "Charming garden restaurant with Indonesian and international dishes",
          duration: "1.5 hours",
          price: 35,
          reason: "Beautiful ambiance, perfect for a relaxed meal",
        },
      ]
    }

    if (lowerPrompt.includes("photo") || lowerPrompt.includes("instagram")) {
      return [
        {
          id: "sug-1",
          title: "Tegallalang Rice Terrace Swing",
          description: "Iconic Instagram swing with panoramic rice terrace views",
          duration: "1 hour",
          price: 35,
          reason: "Most photogenic spot in Ubud area",
        },
        {
          id: "sug-2",
          title: "Tirta Gangga Water Palace",
          description: "Beautiful royal water garden with stunning architecture",
          duration: "2 hours",
          price: 10,
          reason: "Incredible stepping stone photo opportunities",
        },
      ]
    }

    // Default suggestions
    return [
      {
        id: "sug-1",
        title: "Campuhan Ridge Walk",
        description: "Scenic morning walk along a narrow ridge between two valleys",
        duration: "1.5 hours",
        price: 0,
        reason: "Free activity with beautiful sunrise views",
      },
    ]
  }

  const handleApplySuggestion = (suggestion: AISuggestion) => {
    const newActivity: Activity = {
      ...activity,
      title: suggestion.title,
      description: suggestion.description,
      duration: suggestion.duration,
      price: suggestion.price,
    }
    onReplace(newActivity)
  }

  const handleSaveEdit = () => {
    onUpdate(editedActivity)
    setEditMode(false)
  }

  return (
    <div className="bg-card p-4 max-h-[400px] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Wand2 className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm">Edit with AI</h3>
            <p className="text-xs text-muted-foreground">Modify or replace this activity</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Current Activity Preview */}
      <Card className="p-3 mb-4 bg-secondary/30 border-border">
        <div className="flex gap-3">
          {activity.image && (
            <img
              src={activity.image || "/placeholder.svg"}
              alt={activity.title}
              className="w-16 h-16 rounded-lg object-cover"
            />
          )}
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-foreground text-sm truncate">{activity.title}</h4>
            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {activity.time}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {activity.location.split(",")[0]}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="w-3 h-3" />${activity.price}
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs bg-transparent"
            onClick={() => setEditMode(!editMode)}
          >
            {editMode ? "Cancel" : "Edit"}
          </Button>
        </div>

        {/* Manual Edit Mode */}
        {editMode && (
          <div className="mt-3 pt-3 border-t border-border space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Title</label>
              <input
                type="text"
                value={editedActivity.title}
                onChange={(e) => setEditedActivity({ ...editedActivity, title: e.target.value })}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Time</label>
                <input
                  type="time"
                  value={editedActivity.time}
                  onChange={(e) => setEditedActivity({ ...editedActivity, time: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Price ($)</label>
                <input
                  type="number"
                  value={editedActivity.price}
                  onChange={(e) => setEditedActivity({ ...editedActivity, price: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>
            <Button size="sm" className="w-full" onClick={handleSaveEdit}>
              <Check className="w-4 h-4 mr-1" />
              Save Changes
            </Button>
          </div>
        )}
      </Card>

      {/* Quick Prompts */}
      <div className="mb-4">
        <p className="text-xs font-medium text-muted-foreground mb-2">Quick actions</p>
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((qp) => (
            <button
              key={qp.label}
              onClick={() => handleAskAI(qp.prompt)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary hover:bg-secondary/80 text-xs font-medium text-foreground transition-colors disabled:opacity-50"
            >
              <qp.icon className="w-3 h-3 text-primary" />
              {qp.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Input */}
      <div className="relative mb-4">
        <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
        <input
          ref={inputRef}
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAskAI()}
          placeholder="Ask AI to modify this activity..."
          disabled={isLoading}
          className="w-full pl-10 pr-12 py-3 rounded-xl bg-secondary/50 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary disabled:opacity-50"
        />
        <button
          onClick={() => handleAskAI()}
          disabled={isLoading || !prompt.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">AI is thinking...</p>
            <p className="text-xs text-muted-foreground">Finding the best alternatives for you</p>
          </div>
        </div>
      )}

      {/* AI Suggestions */}
      {suggestions.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-medium text-muted-foreground">AI Suggestions</p>
          {suggestions.map((suggestion) => (
            <Card key={suggestion.id} className="p-3 border-primary/20 hover:border-primary/40 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h5 className="font-medium text-foreground text-sm">{suggestion.title}</h5>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{suggestion.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {suggestion.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />${suggestion.price}
                    </span>
                  </div>
                  <p className="text-xs text-primary mt-2 flex items-start gap-1">
                    <Sparkles className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    {suggestion.reason}
                  </p>
                </div>
                <Button size="sm" className="h-8 text-xs" onClick={() => handleApplySuggestion(suggestion)}>
                  <Check className="w-3 h-3 mr-1" />
                  Apply
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
