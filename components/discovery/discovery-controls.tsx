"use client"

import { X, Heart, RotateCcw, Info } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DiscoveryControlsProps {
  onPass: () => void
  onLike: () => void
  onUndo?: () => void
}

export function DiscoveryControls({ onPass, onLike, onUndo }: DiscoveryControlsProps) {
  return (
    <div className="sticky bottom-0 bg-background/90 backdrop-blur-xl border-t border-border/50 py-6 pb-8">
      <div className="max-w-lg mx-auto px-4">
        <div className="flex items-center justify-center gap-4">
          {/* Pass Button */}
          <Button
            variant="outline"
            size="lg"
            className="w-16 h-16 rounded-full border-2 border-red-300 hover:border-red-500 hover:bg-red-50 transition-all bg-card shadow-lg hover:shadow-xl hover:scale-110 active:scale-95"
            onClick={onPass}
          >
            <X className="w-8 h-8 text-red-500" />
            <span className="sr-only">Pass</span>
          </Button>

          {/* Info Button */}
          <Button
            variant="outline"
            size="lg"
            className="w-12 h-12 rounded-full border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-all bg-card shadow-md"
          >
            <Info className="w-5 h-5 text-blue-500" />
            <span className="sr-only">More Info</span>
          </Button>

          {/* Undo Button (optional) */}
          {onUndo && (
            <Button
              variant="outline"
              size="lg"
              className="w-12 h-12 rounded-full border-2 border-amber-200 hover:border-amber-400 hover:bg-amber-50 transition-all bg-card shadow-md"
              onClick={onUndo}
            >
              <RotateCcw className="w-5 h-5 text-amber-500" />
              <span className="sr-only">Undo</span>
            </Button>
          )}

          {/* Like Button */}
          <Button
            variant="outline"
            size="lg"
            className="w-16 h-16 rounded-full border-2 border-green-300 hover:border-green-500 hover:bg-green-50 transition-all bg-card shadow-lg hover:shadow-xl hover:scale-110 active:scale-95"
            onClick={onLike}
          >
            <Heart className="w-8 h-8 text-green-500" />
            <span className="sr-only">Like</span>
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-4">Swipe or tap buttons to discover destinations</p>
      </div>
    </div>
  )
}
