"use client"

import { useState } from "react"
import { Shield, AlertTriangle, CloudRain, Plane, X, ChevronRight, Bell, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export interface SafetyAlert {
  id: string
  type: "weather" | "flight" | "safety" | "health"
  severity: "low" | "medium" | "high"
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
  timestamp: Date
  isRead: boolean
}

const mockAlerts: SafetyAlert[] = [
  {
    id: "1",
    type: "weather",
    severity: "medium",
    title: "Heavy Rain Expected",
    description:
      "Tropical rainstorm forecasted for March 17th in Ubud. Your Mount Batur trek may be affected. Consider rescheduling to March 18th when weather clears.",
    action: {
      label: "Reschedule Trek",
      onClick: () => console.log("Reschedule trek"),
    },
    timestamp: new Date(),
    isRead: false,
  },
  {
    id: "2",
    type: "flight",
    severity: "low",
    title: "Flight Schedule Change",
    description:
      "Your return flight GA415 has been moved from 14:30 to 15:45. Your airport transfer has been automatically adjusted.",
    timestamp: new Date(Date.now() - 3600000),
    isRead: false,
  },
  {
    id: "3",
    type: "safety",
    severity: "high",
    title: "Travel Advisory Update",
    description:
      "Minor volcanic activity detected at Mount Agung. Areas within 4km radius advised to avoid. Your itinerary is not affected, but we're monitoring the situation.",
    timestamp: new Date(Date.now() - 7200000),
    isRead: true,
  },
]

interface VaranShieldProps {
  isOpen: boolean
  onClose: () => void
}

export function VaranShield({ isOpen, onClose }: VaranShieldProps) {
  const [alerts, setAlerts] = useState<SafetyAlert[]>(mockAlerts)

  const unreadCount = alerts.filter((a) => !a.isRead).length

  const markAsRead = (alertId: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === alertId ? { ...a, isRead: true } : a)))
  }

  const markAllAsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })))
  }

  const getAlertIcon = (type: SafetyAlert["type"]) => {
    switch (type) {
      case "weather":
        return CloudRain
      case "flight":
        return Plane
      case "safety":
        return AlertTriangle
      case "health":
        return Shield
      default:
        return Bell
    }
  }

  const getSeverityColor = (severity: SafetyAlert["severity"]) => {
    switch (severity) {
      case "high":
        return "bg-red-100 border-red-300 text-red-800"
      case "medium":
        return "bg-amber-100 border-amber-300 text-amber-800"
      case "low":
        return "bg-blue-100 border-blue-300 text-blue-800"
      default:
        return "bg-secondary border-border"
    }
  }

  const getSeverityBadge = (severity: SafetyAlert["severity"]) => {
    switch (severity) {
      case "high":
        return "bg-red-500 text-white"
      case "medium":
        return "bg-amber-500 text-white"
      case "low":
        return "bg-blue-500 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <Card className="relative w-full max-w-md bg-card border-border shadow-2xl animate-in slide-in-from-right duration-300 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Varan Shield</h2>
              <p className="text-xs text-muted-foreground">Real-time trip protection</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-xs">
                <Check className="w-3 h-3 mr-1" />
                Mark all read
              </Button>
            )}
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status Banner */}
        <div className="px-4 py-3 bg-green-50 border-b border-green-200">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-green-800">All systems active</span>
          </div>
          <p className="text-xs text-green-700 mt-1">
            Monitoring weather, flights, local news, and safety advisories for your trip
          </p>
        </div>

        {/* Alerts List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {alerts.length === 0 ? (
            <div className="text-center py-8">
              <Shield className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No alerts at this time</p>
              <p className="text-xs text-muted-foreground mt-1">{"We'll notify you if anything comes up"}</p>
            </div>
          ) : (
            alerts.map((alert) => {
              const Icon = getAlertIcon(alert.type)
              return (
                <div
                  key={alert.id}
                  className={`rounded-xl border p-4 transition-all ${getSeverityColor(alert.severity)} ${!alert.isRead ? "ring-2 ring-offset-2 ring-primary/20" : "opacity-80"}`}
                  onClick={() => markAsRead(alert.id)}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${getSeverityBadge(alert.severity)}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-sm">{alert.title}</h4>
                        {!alert.isRead && <span className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                      <p className="text-xs leading-relaxed opacity-90">{alert.description}</p>

                      {/* Action Button */}
                      {alert.action && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="mt-3 h-8 text-xs"
                          onClick={(e) => {
                            e.stopPropagation()
                            alert.action?.onClick()
                          }}
                        >
                          {alert.action.label}
                          <ChevronRight className="w-3 h-3 ml-1" />
                        </Button>
                      )}

                      {/* Timestamp */}
                      <p className="text-[10px] opacity-60 mt-2">
                        {alert.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-secondary/30">
          <p className="text-xs text-muted-foreground text-center">
            Varan Shield monitors 50+ data sources including weather services, airline APIs, and government travel
            advisories
          </p>
        </div>
      </Card>
    </div>
  )
}
