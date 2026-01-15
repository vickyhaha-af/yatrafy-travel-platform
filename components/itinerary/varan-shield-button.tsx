"use client"

import { Shield } from "lucide-react"

interface VaranShieldButtonProps {
  unreadCount: number
  onClick: () => void
}

export function VaranShieldButton({ unreadCount, onClick }: VaranShieldButtonProps) {
  return (
    <button
      onClick={onClick}
      className="relative flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors border border-primary/20"
      aria-label="Open Varan Shield alerts"
    >
      <Shield className="w-4 h-4 text-primary" />
      <span className="text-sm font-medium text-primary">Varan Shield</span>

      {/* Notification Badge */}
      {unreadCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
          {unreadCount}
        </span>
      )}

      {/* Active Indicator */}
      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
    </button>
  )
}
