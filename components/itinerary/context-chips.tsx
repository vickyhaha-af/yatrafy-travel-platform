"use client"

import { Sparkles, Sun, Utensils, Mountain, Heart, Zap, Clock, DollarSign } from "lucide-react"

interface ContextChipsProps {
  onAction: (action: string) => void
}

const chips = [
  { icon: Sparkles, label: "Make it adventurous", action: "make_adventurous", color: "text-violet-500" },
  { icon: Sun, label: "Add beach time", action: "add_beach", color: "text-amber-500" },
  { icon: Utensils, label: "More restaurants", action: "find_restaurants", color: "text-orange-500" },
  { icon: Mountain, label: "Outdoor activities", action: "more_outdoor", color: "text-emerald-500" },
  { icon: Heart, label: "Romantic touch", action: "add_romantic", color: "text-pink-500" },
  { icon: Clock, label: "Optimize schedule", action: "optimize", color: "text-blue-500" },
  { icon: DollarSign, label: "Budget options", action: "budget", color: "text-green-500" },
]

export function ContextChips({ onAction }: ContextChipsProps) {
  return (
    <div className="px-4 py-3 border-b border-border bg-gradient-to-r from-secondary/50 to-secondary/30 overflow-x-auto">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground whitespace-nowrap mr-2 flex items-center gap-1">
          <Zap className="w-3 h-3 text-primary" />
          Quick AI actions:
        </span>
        <div className="flex items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.action}
              onClick={() => onAction(chip.action)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-card border border-border text-xs font-medium text-foreground hover:bg-secondary hover:border-primary/30 hover:shadow-md transition-all whitespace-nowrap group"
            >
              <chip.icon className={`w-3.5 h-3.5 ${chip.color} group-hover:scale-110 transition-transform`} />
              {chip.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
