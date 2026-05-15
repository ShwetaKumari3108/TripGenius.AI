
"use client"

import { useState } from "react"
import { Calendar as CalendarIcon, MapPin, Users, Wallet, Plane, Sparkles, ChevronRight, Map as MapIcon, Loader2, Bookmark, Check, Hotel } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { generateItinerary, GenerateItineraryOutput } from "@/ai/flows/generate-itinerary"
import { format } from "date-fns"
import { useFirestore, useUser } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

export default function ItineraryPage() {
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [itinerary, setItinerary] = useState<GenerateItineraryOutput | null>(null)
  const [formData, setFormData] = useState<any>(null)
  const { toast } = useToast()
  const db = useFirestore()
  const { user } = useUser()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setSaved(false)
    const fd = new FormData(e.currentTarget)
    const data = {
      destination: fd.get("destination") as string,
      startDate: fd.get("startDate") as string,
      endDate: fd.get("endDate") as string,
      interests: fd.get("interests") as string,
      budget: fd.get("budget") as string,
      travelers: parseInt(fd.get("travelers") as string) || 1,
    }
    setFormData(data)
    
    try {
      const result = await generateItinerary(data)
      setItinerary(result)
      toast({
        title: "Itinerary Generated!",
        description: `Your trip to ${result.tripName} is ready.`,
      })
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "There was an error generating your itinerary. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  function handleSaveTrip() {
    if (!itinerary || !user || !db) return
    setSaving(true)

    const tripData = {
      ...itinerary,
      ...formData,
      userId: user.uid,
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "trips"), tripData)
      .then(() => {
        setSaved(true)
        toast({
          title: "Trip Saved!",
          description: "Your itinerary has been added to your collection.",
        })
      })
      .catch(async (err) => {
        const permsError = new FirestorePermissionError({
          path: "trips",
          operation: "create",
          requestResourceData: tripData,
        })
        errorEmitter.emit("permission-error", permsError)
      })
      .finally(() => setSaving(false))
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <MapIcon className="h-10 w-10 text-primary" />
          India Trip Generator
        </h1>
        <p className="text-muted-foreground">Expertly crafted itineraries focused on authentic experiences and local stays.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="glass-card border-none h-fit bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Plan Your Journey</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="destination">Indian Destination</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="destination" name="destination" placeholder="e.g. Jaipur, Manali, Hampi" className="pl-10 glass bg-white" required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input id="startDate" name="startDate" type="date" className="glass bg-white" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input id="endDate" name="endDate" type="date" className="glass bg-white" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="interests">Interests</Label>
                <Input id="interests" name="interests" placeholder="e.g. street food, history, hiking" className="glass bg-white" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget (INR)</Label>
                  <Select name="budget" defaultValue="mid-range">
                    <SelectTrigger className="glass bg-white">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="backpacker">Backpacker</SelectItem>
                      <SelectItem value="mid-range">Mid-range</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="travelers">Travelers</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="travelers" name="travelers" type="number" min="1" defaultValue="1" className="pl-10 glass bg-white" />
                  </div>
                </div>
              </div>

              <Button type="submit" disabled={loading} className="w-full h-12 neon-glow bg-primary text-white font-bold">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Mapping Routes...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Itinerary
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          {itinerary ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="glass-card border-none bg-gradient-to-br from-primary/5 to-accent/5">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-3xl font-bold text-foreground">{itinerary.tripName}</CardTitle>
                    <Button 
                      variant="outline" 
                      onClick={handleSaveTrip} 
                      disabled={saving || saved || !user}
                      className="glass border-primary/20"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4 text-green-500" /> : <Bookmark className="h-4 w-4" />}
                      <span className="ml-2">{saved ? "Saved" : "Save Trip"}</span>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {itinerary.overview}
                  </p>
                </CardContent>
              </Card>

              {itinerary.hotelSuggestions && itinerary.hotelSuggestions.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Hotel className="h-5 w-5 text-primary" />
                    Recommended Stays
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {itinerary.hotelSuggestions.map((hotel, idx) => (
                      <Card key={idx} className="glass-card border-none bg-white p-4 shadow-sm">
                        <h4 className="font-bold text-foreground">{hotel.name}</h4>
                        <p className="text-xs text-primary font-medium">{hotel.area} • {hotel.priceRange}</p>
                        <p className="text-sm text-muted-foreground mt-2">{hotel.description}</p>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-8 pt-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5 text-primary" />
                  Daily Plan
                </h3>
                {itinerary.days.map((day) => (
                  <div key={day.dayNumber} className="relative pl-8 border-l-2 border-primary/20 space-y-4">
                    <div className="absolute -left-[11px] top-0 h-5 w-5 rounded-full bg-primary border-4 border-background" />
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-foreground">Day {day.dayNumber}: {day.theme}</h3>
                      <span className="text-sm font-medium text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                        {day.date}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-4">
                      {day.activities.map((activity, idx) => (
                        <Card key={idx} className="glass-card border-none bg-white hover:bg-gray-50 transition-colors shadow-sm">
                          <CardContent className="p-4 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-primary tracking-widest uppercase">{activity.time}</span>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                {activity.location}
                              </div>
                            </div>
                            <p className="text-foreground font-medium">{activity.description}</p>
                            {activity.notes && (
                              <p className="text-xs italic text-muted-foreground bg-gray-50 p-2 rounded-md border-l-2 border-accent/50">
                                💡 {activity.notes}
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center glass-card border-dashed border-gray-200 p-12 bg-gray-50/50">
              <div className="p-6 rounded-full bg-white mb-6 shadow-sm">
                <Sparkles className="h-16 w-16 text-muted-foreground opacity-30" />
              </div>
              <h2 className="text-2xl font-bold text-muted-foreground">Explore Incredible India</h2>
              <p className="text-muted-foreground max-w-sm mt-2">
                Fill out the form to the left to see your custom India trip itinerary.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
