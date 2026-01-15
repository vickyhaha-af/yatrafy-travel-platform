"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, Compass, Map, Plane, Heart } from "lucide-react"

const destinations = [
  { name: "Bali", href: "/destinations/bali", tag: "Trending" },
  { name: "Maldives", href: "/destinations/maldives", tag: "Honeymoon" },
  { name: "Japan", href: "/destinations/japan", tag: "Cultural" },
  { name: "Switzerland", href: "/destinations/switzerland", tag: "Scenic" },
  { name: "Thailand", href: "/destinations/thailand", tag: "Budget" },
  { name: "Greece", href: "/destinations/greece", tag: "Popular" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-primary-foreground font-bold text-lg">Y</span>
            </div>
            <span className="font-serif text-2xl font-semibold text-foreground tracking-tight">Yatrafy</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Destinations Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsDestinationsOpen(true)}
                onMouseLeave={() => setIsDestinationsOpen(false)}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50"
              >
                <Map className="w-4 h-4" />
                Destinations
                <ChevronDown className={`w-4 h-4 transition-transform ${isDestinationsOpen ? "rotate-180" : ""}`} />
              </button>

              {isDestinationsOpen && (
                <div
                  onMouseEnter={() => setIsDestinationsOpen(true)}
                  onMouseLeave={() => setIsDestinationsOpen(false)}
                  className="absolute top-full left-0 mt-1 w-64 bg-card rounded-xl shadow-xl border border-border p-2 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  {destinations.map((dest) => (
                    <Link
                      key={dest.name}
                      href={dest.href}
                      className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors group"
                    >
                      <span className="text-sm font-medium text-foreground">{dest.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{dest.tag}</span>
                    </Link>
                  ))}
                  <div className="border-t border-border mt-2 pt-2">
                    <Link
                      href="/explore"
                      className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors text-primary font-medium text-sm"
                    >
                      <Compass className="w-4 h-4" />
                      Explore All Destinations
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/explore"
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50"
            >
              <Compass className="w-4 h-4" />
              Explore
            </Link>

            <Link
              href="/discover"
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-pink-500/10 to-orange-500/10 text-pink-600 hover:from-pink-500/20 hover:to-orange-500/20 transition-colors"
            >
              <Heart className="w-4 h-4" />
              Travel Tinder
            </Link>

            <Link
              href="/my-trips"
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50"
            >
              <Plane className="w-4 h-4" />
              My Trips
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              Sign In
            </Button>
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-all"
              onClick={() => router.push("/plan")}
            >
              Start Planning
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col px-4 py-4 gap-1">
            <Link
              href="/explore"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <Compass className="w-5 h-5 text-primary" />
              Explore Destinations
            </Link>
            <Link
              href="/discover"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <Heart className="w-5 h-5 text-pink-500" />
              Travel Tinder
            </Link>
            <Link
              href="/my-trips"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <Plane className="w-5 h-5 text-primary" />
              My Trips
            </Link>

            <div className="border-t border-border my-2" />

            <div className="grid grid-cols-2 gap-2">
              {destinations.slice(0, 4).map((dest) => (
                <Link
                  key={dest.name}
                  href={dest.href}
                  className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {dest.name}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-border mt-2">
              <Button variant="outline" className="w-full justify-center bg-transparent">
                Sign In
              </Button>
              <Button
                className="w-full bg-primary text-primary-foreground justify-center"
                onClick={() => {
                  setIsMenuOpen(false)
                  router.push("/plan")
                }}
              >
                Start Planning
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
