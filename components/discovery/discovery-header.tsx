"use client"

import { ArrowLeft, Heart, Sparkles } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface DiscoveryHeaderProps {
  currentIndex: number
  total: number
  likedCount: number
  onBack: () => void
}

export function DiscoveryHeader({ currentIndex, total, likedCount, onBack }: DiscoveryHeaderProps) {
  const progress = (currentIndex / total) * 100

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Exit</span>
          </button>

          {/* Title */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <h1 className="font-serif text-lg font-semibold text-foreground">Travel Tinder</h1>
          </div>

          {/* Liked Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
            <Sparkles className="w-4 h-4 text-green-500" />
            <span className="text-sm font-semibold text-green-600">{likedCount}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-3">
          <Progress value={progress} className="h-2 flex-1 bg-secondary" />
          <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
            {currentIndex + 1} of {total}
          </span>
        </div>
      </div>
    </header>
  )
}
