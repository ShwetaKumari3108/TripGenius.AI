
"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Map as MapIcon, Search, MapPin, Navigation, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getStateBySlug, indianStates } from "@/lib/indian-states"

export default function MapHubPage() {
  const searchParams = useSearchParams()
  const stateSlug = searchParams.get("state")

  const stateFromUrl = stateSlug ? getStateBySlug(stateSlug) : undefined
  const initialLocation = stateFromUrl?.mapQuery ?? "India"

  const [query, setQuery] = useState(stateFromUrl?.name ?? "")
  const [mapLocation, setMapLocation] = useState(initialLocation)
  const [sidebarPlaces, setSidebarPlaces] = useState(
    stateFromUrl?.touristPlaces ?? []
  )
  const [sidebarTitle, setSidebarTitle] = useState(
    stateFromUrl ? `${stateFromUrl.name} — Tourist Places` : "Featured Landmarks"
  )

  useEffect(() => {
    if (!stateFromUrl) return
    setQuery(stateFromUrl.name)
    setMapLocation(stateFromUrl.mapQuery)
    setSidebarPlaces(stateFromUrl.touristPlaces)
    setSidebarTitle(`${stateFromUrl.name} — Tourist Places`)
  }, [stateFromUrl])

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (query.trim()) {
      setMapLocation(query)
    }
  }

  const handleLandmarkClick = (name: string) => {
    setMapLocation(name)
    setQuery(name)
  }

  const handleStateSelect = (slug: string) => {
    const state = getStateBySlug(slug)
    if (!state) return
    setQuery(state.name)
    setMapLocation(state.mapQuery)
    setSidebarPlaces(state.touristPlaces)
    setSidebarTitle(`${state.name} — Tourist Places`)
  }

  const defaultLandmarks = [
    { name: "Taj Mahal, Agra", dist: "Uttar Pradesh", type: "Wonder" },
    { name: "Amber Fort, Jaipur", dist: "Rajasthan", type: "Heritage" },
    { name: "Golden Temple, Amritsar", dist: "Punjab", type: "Spiritual" },
    { name: "Munnar, Kerala", dist: "Kerala", type: "Nature" },
  ]

  const listItems = sidebarPlaces.length > 0
    ? sidebarPlaces.map((p) => ({
        name: p.name,
        dist: stateFromUrl?.capital ?? "India",
        type: p.type,
      }))
    : defaultLandmarks

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <MapIcon className="h-10 w-10 text-primary" />
          India Interactive Mapping Hub
        </h1>
        <p className="text-muted-foreground">
          {stateFromUrl
            ? `Exploring ${stateFromUrl.name} — click any place to view it on the map.`
            : "Visualize your routes across Incredible India and explore nearby landmarks."}
        </p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 overflow-hidden">
        <Card className="lg:col-span-3 glass-card border-none overflow-hidden p-0 relative bg-white shadow-sm min-h-[400px]">
          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(mapLocation)}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-[24px] absolute inset-0"
          />
          <form
            onSubmit={handleSearch}
            className="absolute top-6 left-6 right-6 flex items-center gap-3 z-10"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Indian city or landmark..."
                className="pl-10 glass bg-white/90 shadow-xl h-12"
              />
            </div>
            <Button type="submit" size="icon" className="h-12 w-12 neon-glow bg-primary text-white border-none">
              <Navigation className="h-5 w-5" />
            </Button>
          </form>
        </Card>

        <div className="flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          <Card className="glass-card border-none bg-white shadow-sm">
            <CardContent className="p-4 space-y-4">
              <h3 className="font-bold text-foreground flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {sidebarTitle}
              </h3>
              <div className="space-y-3">
                {listItems.map((poi) => (
                  <div
                    key={poi.name}
                    onClick={() => handleLandmarkClick(poi.name)}
                    className="p-3 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                        {poi.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{poi.dist}</span>
                    </div>
                    <Badge variant="outline" className="text-[10px] py-0 bg-white border-gray-200">
                      {poi.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none bg-white shadow-sm">
            <CardContent className="p-4 space-y-3">
              <h3 className="font-bold text-foreground text-sm">Quick: Indian States</h3>
              <div className="flex flex-wrap gap-2">
                {indianStates.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => handleStateSelect(s.slug)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      stateFromUrl?.slug === s.slug
                        ? "bg-primary text-white border-primary"
                        : "bg-gray-50 border-gray-200 hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none bg-primary/5">
            <CardContent className="p-4 space-y-3">
              <h3 className="font-bold text-foreground flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" />
                Travel Info
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Click the location icon on any state card on the home page, or pick a state above. Click any tourist place to jump to it on the map.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
