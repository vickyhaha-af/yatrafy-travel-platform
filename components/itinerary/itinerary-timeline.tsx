"use client"

import type { Activity } from "./itinerary-builder"
import { Card } from "@/components/ui/card"
import { Clock, MapPin, Trash2, Pencil, Sparkles } from "lucide-react"

interface ItineraryTimelineProps {
  activities: Activity[]
  selectedActivity: Activity | null
  editingActivity: Activity | null
  onActivitySelect: (activity: Activity) => void
  onEditActivity: (activity: Activity) => void
  onRemoveActivity: (activityId: string) => void
}

export function ItineraryTimeline({
  activities,
  selectedActivity,
  editingActivity,
  onActivitySelect,
  onEditActivity,
  onRemoveActivity,
}: ItineraryTimelineProps) {
  // Group activities by day
  const activitiesByDay = activities.reduce(
    (acc, activity) => {
      if (!acc[activity.day]) {
        acc[activity.day] = []
      }
      acc[activity.day].push(activity)
      return acc
    },
    {} as Record<number, Activity[]>,
  )

  const getTypeColor = (type: Activity["type"]) => {
    switch (type) {
      case "hotel":
        return "bg-blue-500"
      case "restaurant":
        return "bg-amber-500"
      case "activity":
        return "bg-emerald-500"
      case "transport":
        return "bg-gray-500"
      default:
        return "bg-primary"
    }
  }

  const getTypeLabel = (type: Activity["type"]) => {
    switch (type) {
      case "hotel":
        return "Stay"
      case "restaurant":
        return "Dining"
      case "activity":
        return "Activity"
      case "transport":
        return "Transport"
      default:
        return type
    }
  }

  const formatDay = (day: number) => {
    const startDate = new Date("2026-03-15")
    startDate.setDate(startDate.getDate() + day - 1)
    return startDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-xl font-semibold text-foreground">Your Itinerary</h2>
        <span className="text-sm text-muted-foreground">{activities.length} activities</span>
      </div>

      <div className="space-y-8">
        {Object.entries(activitiesByDay).map(([day, dayActivities]) => (
          <div key={day}>
            {/* Day Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex flex-col items-center justify-center shadow-md">
                <span className="text-lg font-bold leading-none">{day}</span>
                <span className="text-[10px] uppercase tracking-wide opacity-80">Day</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{formatDay(Number(day))}</h3>
                <p className="text-xs text-muted-foreground">
                  {dayActivities.length} {dayActivities.length === 1 ? "activity" : "activities"} planned
                </p>
              </div>
            </div>

            {/* Day Activities */}
            <div className="ml-6 border-l-2 border-border pl-6 space-y-4">
              {dayActivities.map((activity) => {
                const isSelected = selectedActivity?.id === activity.id
                const isEditing = editingActivity?.id === activity.id

                return (
                  <Card
                    key={activity.id}
                    className={`p-4 cursor-pointer transition-all duration-200 hover:shadow-lg group ${
                      isEditing
                        ? "ring-2 ring-primary border-primary bg-primary/5"
                        : isSelected
                          ? "ring-2 ring-primary/50 border-primary/50"
                          : "border-border hover:border-primary/30"
                    }`}
                    onClick={() => onActivitySelect(activity)}
                  >
                    <div className="flex gap-4">
                      {/* Image */}
                      {activity.image && (
                        <img
                          src={activity.image || "/placeholder.svg"}
                          alt={activity.title}
                          className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                        />
                      )}

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold text-white ${getTypeColor(activity.type)}`}
                              >
                                {getTypeLabel(activity.type)}
                              </span>
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {activity.time}
                              </span>
                            </div>
                            <h4 className="font-semibold text-foreground">{activity.title}</h4>
                          </div>

                          {/* Price */}
                          <span className="text-lg font-bold text-primary whitespace-nowrap">${activity.price}</span>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-1 mb-2">{activity.description}</p>

                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {activity.location}
                          </p>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                onEditActivity(activity)
                              }}
                              className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                              title="Edit with AI"
                            >
                              <Sparkles className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                onEditActivity(activity)
                              }}
                              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                              title="Edit manually"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                onRemoveActivity(activity.id)
                              }}
                              className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                              title="Remove"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Duration Badge */}
                        <div className="mt-2">
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-secondary/50 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {activity.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Editing Indicator */}
                    {isEditing && (
                      <div className="mt-3 pt-3 border-t border-primary/20 flex items-center gap-2 text-primary text-sm">
                        <Sparkles className="w-4 h-4" />
                        <span className="font-medium">Editing with AI Assistant</span>
                      </div>
                    )}
                  </Card>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
