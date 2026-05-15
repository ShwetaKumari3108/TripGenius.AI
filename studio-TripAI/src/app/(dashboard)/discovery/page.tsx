
"use client"

import { useState } from "react"
import { Compass, Sparkles, MapPin, Globe, Loader2, ArrowRight, Map } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { discoverDestinations, DiscoverDestinationsOutput } from "@/ai/flows/discover-destinations"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function DiscoveryPage() {
  const [loading, setLoading] = useState(false)
  const [recommendations, setRecommendations] = useState<DiscoverDestinationsOutput["recommendations"]>([])
  const { toast } = useToast()

  async function handleDiscover(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    try {
      const result = await discoverDestinations({
        travelInterests: formData.get("interests") as string,
        desiredAtmosphere: formData.get("atmosphere") as string,
      })
      setRecommendations(result.recommendations)
    } catch (error) {
      toast({
        title: "Discovery Failed",
        description: "Something went wrong while finding destinations. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <Compass className="h-10 w-10 text-primary" />
          AI Destination Discovery
        </h1>
        <p className="text-muted-foreground">Discover the hidden gems across all 29 states of Incredible India.</p>
      </div>

      <Card className="glass-card border-none bg-gradient-to-r from-primary/5 via-white to-accent/5">
        <CardContent className="p-8">
          <form onSubmit={handleDiscover} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div className="space-y-2">
              <Label htmlFor="interests">Travel Interests</Label>
              <Input id="interests" name="interests" placeholder="e.g. street food, hill stations, temples" className="glass bg-white" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="atmosphere">Desired Atmosphere</Label>
              <Input id="atmosphere" name="atmosphere" placeholder="e.g. peaceful, royal, adventurous" className="glass bg-white" required />
            </div>
            <Button type="submit" disabled={loading} className="h-10 neon-glow bg-primary text-white">
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Discover Destinations
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Popular States Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-foreground">Explore India by Region</h2>
            <p className="text-muted-foreground">Iconic landmarks from major Indian states</p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80">
            View All States <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PlaceHolderImages.slice(0, 10).map((img, idx) => (
            <Card key={img.id} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border-none cursor-pointer">
              <img 
                src={img.imageUrl} 
                alt={img.description} 
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={img.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold text-lg">{img.id.split('-')[0].charAt(0).toUpperCase() + img.id.split('-')[0].slice(1)}</p>
                <p className="text-white/70 text-xs line-clamp-1">{img.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* AI Recommendations Section */}
      {recommendations.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <h2 className="text-2xl font-bold text-foreground">AI Curated for You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((rec, idx) => (
              <Card key={idx} className="glass-card border-none group overflow-hidden animate-in fade-in zoom-in-95 duration-500 bg-white shadow-sm" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${rec.destinationName.replace(/\s/g, '')}/600/400`} 
                    alt={rec.destinationName} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint="indian destination"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant={rec.category === "Hidden Gem" ? "secondary" : "default"} className="glass shadow-lg">
                      {rec.category}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-bold text-white">{rec.destinationName}</h3>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {rec.description}
                  </p>
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-widest">Why recommended</h4>
                    <p className="text-sm text-foreground">{rec.whyRecommended}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-accent uppercase tracking-widest">Points of Interest</h4>
                    <div className="flex flex-wrap gap-2">
                      {rec.pointsOfInterest.map((poi, pIdx) => (
                        <Badge key={pIdx} variant="outline" className="text-[10px] bg-gray-50 border-gray-100 text-foreground">
                          {poi}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <Button variant="outline" className="w-full glass border-primary/20 text-primary hover:bg-primary/5">
                    Plan Trip <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}

      {!loading && recommendations.length === 0 && (
        <div className="h-64 flex flex-col items-center justify-center glass-card border-dashed border-gray-200 opacity-60">
          <Map className="h-12 w-12 mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Try the AI tool to find unique spots across the 29 states</p>
        </div>
      )}
    </div>
  )
}
