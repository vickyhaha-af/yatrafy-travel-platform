"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Instagram, X, Sparkles, LinkIcon } from "lucide-react"

export function InstagramFab() {
  const [isOpen, setIsOpen] = useState(false)
  const [reelUrl, setReelUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!reelUrl.trim()) return

    setIsLoading(true)
    // Simulate processing - will be connected to AI later
    setTimeout(() => {
      setIsLoading(false)
      setIsOpen(false)
      setReelUrl("")
      // Navigate to itinerary builder with parsed data
    }, 2000)
  }

  return (
    <>
      {/* FAB Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center group"
        aria-label="Paste Instagram Reel"
      >
        <Instagram className="w-6 h-6" />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-foreground text-background text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Paste a Reel for instant itinerary
        </span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

          {/* Modal */}
          <div className="relative bg-card rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-secondary transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center">
                <Instagram className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Paste Your Inspiration</h3>
                <p className="text-sm text-muted-foreground">Turn any travel reel into your itinerary</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <div className="relative mb-4">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="url"
                  placeholder="Paste Instagram Reel URL..."
                  value={reelUrl}
                  onChange={(e) => setReelUrl(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-input border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  disabled={isLoading}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl py-3 h-auto"
                disabled={isLoading || !reelUrl.trim()}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                    Analyzing reel...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Itinerary
                  </>
                )}
              </Button>
            </form>

            {/* Helper Text */}
            <p className="text-xs text-muted-foreground text-center mt-4">
              Our AI extracts destinations, activities, and vibes from the reel to create your perfect trip
            </p>
          </div>
        </div>
      )}
    </>
  )
}
