
import Link from "next/link"
import { Globe, Shield, Zap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Logo } from "@/components/ui/logo"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { SplashScreen } from "@/components/splash-screen"
import { IconicStatesSection } from "@/components/iconic-states-section"

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-travel-mountain');

  return (
    <div className="min-h-screen bg-background selection:bg-accent selection:text-accent-foreground">
      <SplashScreen />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-100 bg-white/70 backdrop-blur-xl">
        <div className="container mx-auto px-6 max-w-[1400px] h-20 flex items-center justify-between">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <Logo />
          </Link>
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
            <Link href="/itinerary" className="hover:text-primary transition-colors">Itinerary Gen</Link>
            <Link href="/trips" className="hover:text-primary transition-colors">My Trips</Link>
            <Link href="/discovery" className="hover:text-primary transition-colors">Discover</Link>
            <Link href="/map" className="hover:text-primary transition-colors">Map Hub</Link>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-foreground hover:bg-gray-100" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button className="bg-primary text-white neon-glow hover:bg-primary/90" asChild>
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section â€” single viewport */}
      <section className="relative h-[100dvh] min-h-[520px] max-h-[100dvh] flex items-center overflow-hidden pt-20 box-border">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[min(50vh,400px)] bg-primary/5 blur-[120px] rounded-full opacity-30 pointer-events-none" />
        <div className="container mx-auto px-6 max-w-[1400px] relative z-10 w-full py-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-14 xl:gap-20 items-center">
            {/* Left Column: Text Content */}
            <div className="space-y-4 md:space-y-5 animate-in fade-in slide-in-from-left-8 duration-1000">
              <p className="text-[10px] md:text-xs font-bold text-primary tracking-wide">
                Namaste, Traveler!
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground leading-[1.08]">
                Incredible India, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-text-shimmer">
                  Planned by AI.
                </span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
                ¨ Discover India like never before - from royal palaces to breathtaking hidden destinations.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Button className="h-11 md:h-12 px-8 text-base bg-primary text-white neon-glow hover:bg-primary/90 group w-full sm:w-auto" asChild>
                  <Link href="/dashboard">
                    Plan Your Trip <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button variant="outline" className="h-11 md:h-12 px-8 text-base glass border-gray-200 hover:bg-gray-50 w-full sm:w-auto" asChild>
                  <Link href="/discovery">Explore States</Link>
                </Button>
              </div>
            </div>

            {/* Right Column: Split Image Collage/Map */}
            <div className="relative hidden lg:block w-full aspect-square lg:ml-auto lg:mr-2 xl:mr-4 max-h-[min(68vh,600px)] lg:max-w-[min(68vh,600px)] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white animate-in fade-in zoom-in-95 duration-1000 delay-200 bg-white">
              <img 
                src={heroImage?.imageUrl || "https://picsum.photos/seed/travel-mountain/800/800"} 
                alt="Travel Mountain Adventure" 
                className="w-full h-full object-cover"
                data-ai-hint="travel mountain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      <IconicStatesSection />
      {/* Feature Section */}
      <section id="features" className="py-32 bg-gray-50/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass-card border-none p-6 hover:scale-[1.02] transition-transform duration-300 bg-white">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Local Expertise</h3>
              <p className="text-muted-foreground">AI itineraries that know the best time to visit the Taj or the most scenic train routes in the Western Ghats.</p>
            </Card>
            <Card className="glass-card border-none p-6 hover:scale-[1.02] transition-transform duration-300 bg-white">
              <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Globe className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Hidden Gems</h3>
              <p className="text-muted-foreground">Discover secluded beaches in Gokarna or ancient monasteries in Spiti that guidebooks might miss.</p>
            </Card>
            <Card className="glass-card border-none p-6 hover:scale-[1.02] transition-transform duration-300 bg-white">
              <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Budget Tracker</h3>
              <p className="text-muted-foreground">Keep track of every rupee spent on autos, hotels, and street food with our real-time budget manager.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="glass-card border-none p-12 md:p-20 relative overflow-hidden text-center space-y-8 bg-primary/5">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-50" />
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Start your Indian adventure today</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join thousands of travelers exploring Incredible India smarter with TripGeniusAI.
              </p>
              <Button className="h-14 px-10 text-lg bg-primary text-white hover:bg-primary/90 font-bold" asChild>
                <Link href="/dashboard">Create Free Account</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <Logo />
            <div className="flex flex-col items-center gap-2">
              <p className="text-muted-foreground text-sm font-medium">
                Made by <span className="text-primary font-bold">SHWETA KUMARI</span>
              </p>
              <p className="text-xs text-muted-foreground/60">
                Â© {new Date().getFullYear()} TripGeniusAI. All rights reserved.
              </p>
            </div>
            <div className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
