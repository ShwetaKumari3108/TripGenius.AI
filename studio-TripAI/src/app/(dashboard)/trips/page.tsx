
"use client"

import { Bookmark, Calendar, MapPin, MoreVertical, Search, Filter, Plus, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCollection, useUser, useFirestore } from "@/firebase"
import { collection, query, where, orderBy } from "firebase/firestore"
import Link from "next/link"
import { useMemo } from "react"

export default function TripsPage() {
  const { user } = useUser()
  const db = useFirestore()

  const tripsQuery = useMemo(() => {
    if (!db || !user) return null
    return query(
      collection(db, "trips"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    )
  }, [db, user])

  const { data: trips, loading } = useCollection(tripsQuery)

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <Bookmark className="h-10 w-10 text-primary" />
            Your India Trip Archive
          </h1>
          <p className="text-muted-foreground">Access your saved itineraries and planned adventures.</p>
        </div>
        <Button className="neon-glow bg-primary text-white" asChild>
          <Link href="/itinerary">
            <Plus className="h-4 w-4 mr-2" /> Plan New Trip
          </Link>
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search your trips..." className="pl-10 glass bg-white" />
        </div>
        <Button variant="outline" className="glass bg-white border-gray-200">
          <Filter className="h-4 w-4 mr-2" /> All Trips
        </Button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-muted-foreground">Fetching your journeys...</p>
        </div>
      ) : trips && trips.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {trips.map((trip) => (
            <Card key={trip.id} className="glass-card border-none overflow-hidden group cursor-pointer hover:bg-gray-50 transition-all bg-white shadow-sm">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 relative h-48 md:h-auto overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${trip.destination.replace(/\s/g, '')}/800/400`} 
                    alt={trip.destination} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="default" className="glass shadow-lg">
                      {trip.budget}
                    </Badge>
                  </div>
                </div>
                <CardContent className="md:w-2/3 p-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="text-2xl font-bold text-foreground">{trip.tripName}</h3>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span className="text-sm">{trip.destination}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-gray-100">
                        <MoreVertical className="h-5 w-5" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground/70">
                      <Calendar className="h-4 w-4" />
                      {trip.startDate} to {trip.endDate}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {trip.overview}
                    </p>
                  </div>
                  <div className="flex gap-4 pt-6">
                    <Button variant="outline" className="flex-1 glass bg-white border-gray-200 text-foreground hover:bg-gray-50">View Details</Button>
                    <Button className="flex-1 bg-primary text-white neon-glow">Update Plan</Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center glass-card border-dashed border-gray-200">
          <Bookmark className="h-16 w-16 text-muted-foreground opacity-20 mb-4" />
          <h3 className="text-xl font-bold text-foreground">No saved trips yet</h3>
          <p className="text-muted-foreground max-w-xs mt-2">
            Start using the India Trip Generator to plan and save your dream journeys.
          </p>
          <Button className="mt-6 bg-primary text-white" asChild>
            <Link href="/itinerary">Generate My First Trip</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
