"use client"

import type { Activity } from "./itinerary-builder"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Check, X, CreditCard, Shield } from "lucide-react"

interface TripCartProps {
  activities: Activity[]
  onBookActivity: (activityId: string) => void
  onRemoveActivity: (activityId: string) => void
}

export function TripCart({ activities, onBookActivity, onRemoveActivity }: TripCartProps) {
  const unbookedActivities = activities.filter((a) => !a.isBooked)
  const bookedActivities = activities.filter((a) => a.isBooked)
  const totalPrice = activities.reduce((sum, a) => sum + a.price, 0)
  const bookedPrice = bookedActivities.reduce((sum, a) => sum + a.price, 0)

  return (
    <div className="p-4 bg-card">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <ShoppingCart className="w-4 h-4 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground">Trip Cart</h3>
        </div>
        <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
          {bookedActivities.length}/{activities.length} booked
        </span>
      </div>

      {/* Items */}
      <div className="space-y-2 mb-4 max-h-32 overflow-y-auto">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className={`flex items-center justify-between p-2.5 rounded-xl transition-colors ${
              activity.isBooked
                ? "bg-green-50 border border-green-200"
                : "bg-secondary/30 border border-transparent hover:border-border"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              {activity.isBooked ? (
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 flex-shrink-0" />
              )}
              <span className="text-sm text-foreground truncate">{activity.title}</span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-sm font-semibold text-foreground">${activity.price}</span>
              {!activity.isBooked && (
                <button
                  onClick={() => onRemoveActivity(activity.id)}
                  className="p-1 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="border-t border-border pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Booked</span>
          <span className="font-medium text-green-600">${bookedPrice}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Remaining</span>
          <span className="font-medium">${totalPrice - bookedPrice}</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
          <span>Total</span>
          <span className="text-primary">${totalPrice}</span>
        </div>
      </div>

      {/* Book Button */}
      {unbookedActivities.length > 0 && (
        <Button
          className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90 py-5 h-auto rounded-xl shadow-md"
          onClick={() => unbookedActivities.forEach((a) => onBookActivity(a.id))}
        >
          <CreditCard className="w-5 h-5 mr-2" />
          Book All (${totalPrice - bookedPrice})
        </Button>
      )}

      {/* Varan Shield Badge */}
      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Shield className="w-4 h-4 text-primary" />
        <span>Protected by Varan Shield</span>
      </div>
    </div>
  )
}
