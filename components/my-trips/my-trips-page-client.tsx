"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plane, Calendar, MapPin, Clock, Plus, ChevronRight, CheckCircle, AlertCircle } from "lucide-react"

const sampleTrips = [
  {
    id: "trip-1",
    destination: "Bali, Indonesia",
    image: "/bali-rice-terraces-temple-sunrise-tropical-paradis.jpg",
    dates: "Mar 15 - Mar 22, 2026",
    status: "upcoming",
    daysUntil: 45,
    activities: 12,
    travelers: 2,
  },
  {
    id: "trip-2",
    destination: "Japan",
    image: "/japan-kyoto-temple-cherry-blossom-spring-tradition.jpg",
    dates: "May 1 - May 10, 2026",
    status: "planning",
    daysUntil: 90,
    activities: 8,
    travelers: 2,
  },
]

const pastTrips = [
  {
    id: "trip-3",
    destination: "Maldives",
    image: "/maldives-overwater-villa-crystal-blue-ocean-sunset.jpg",
    dates: "Dec 20 - Dec 26, 2025",
    status: "completed",
    activities: 10,
    travelers: 2,
  },
]

export function MyTripsPageClient() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("upcoming")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return (
          <Badge className="bg-green-100 text-green-700 border-green-200">
            <CheckCircle className="w-3 h-3 mr-1" />
            Confirmed
          </Badge>
        )
      case "planning":
        return (
          <Badge className="bg-amber-100 text-amber-700 border-amber-200">
            <AlertCircle className="w-3 h-3 mr-1" />
            Planning
          </Badge>
        )
      case "completed":
        return <Badge className="bg-secondary text-secondary-foreground">Completed</Badge>
      default:
        return null
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-2">My Trips</h1>
              <p className="text-muted-foreground">Manage your upcoming adventures and past memories</p>
            </div>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              onClick={() => router.push("/plan")}
            >
              <Plus className="w-4 h-4" />
              Plan New Trip
            </Button>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
              <TabsTrigger value="upcoming" className="gap-2">
                <Plane className="w-4 h-4" />
                Upcoming ({sampleTrips.length})
              </TabsTrigger>
              <TabsTrigger value="past" className="gap-2">
                <Clock className="w-4 h-4" />
                Past ({pastTrips.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-4">
              {sampleTrips.length > 0 ? (
                sampleTrips.map((trip) => (
                  <Card
                    key={trip.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                    onClick={() => router.push("/plan")}
                  >
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-64 h-48 md:h-auto overflow-hidden">
                        <img
                          src={trip.image || "/placeholder.svg"}
                          alt={trip.destination}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <CardContent className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
                              {trip.destination}
                            </h3>
                            <div className="flex items-center gap-2 text-muted-foreground text-sm">
                              <Calendar className="w-4 h-4" />
                              <span>{trip.dates}</span>
                            </div>
                          </div>
                          {getStatusBadge(trip.status)}
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {trip.activities} activities planned
                          </span>
                          <span>{trip.travelers} travelers</span>
                        </div>

                        {trip.daysUntil && (
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-primary">
                              {trip.daysUntil} days until departure
                            </span>
                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                          </div>
                        )}
                      </CardContent>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-16 bg-secondary/30 rounded-2xl">
                  <Plane className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">No upcoming trips</h3>
                  <p className="text-muted-foreground mb-6">Start planning your next adventure!</p>
                  <Button onClick={() => router.push("/plan")}>Plan a Trip</Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="past" className="space-y-4">
              {pastTrips.map((trip) => (
                <Card
                  key={trip.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group opacity-80 hover:opacity-100"
                  onClick={() => router.push("/plan")}
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-64 h-48 md:h-auto overflow-hidden">
                      <img
                        src={trip.image || "/placeholder.svg"}
                        alt={trip.destination}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                    </div>
                    <CardContent className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-foreground mb-1">{trip.destination}</h3>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <Calendar className="w-4 h-4" />
                            <span>{trip.dates}</span>
                          </div>
                        </div>
                        {getStatusBadge(trip.status)}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {trip.activities} activities • {trip.travelers} travelers
                        </span>
                        <Button variant="outline" size="sm">
                          View Memories
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </main>
  )
}
