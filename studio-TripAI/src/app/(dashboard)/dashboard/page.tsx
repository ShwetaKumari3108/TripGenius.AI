
"use client"

import { Sparkles, Calendar, MapPin, TrendingUp, ArrowRight, Wallet, Compass, Map as MapIcon, Star, Info, ChevronRight, TrainFront, Mountain, Flower2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useUser } from "@/firebase"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "@/components/ui/badge"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import * as React from "react"

export default function DashboardPage() {
  const { user } = useUser()
  
  const heroAutoplay = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  )
  
  const journeyAutoplay = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false })
  )

  const heroImages = [
    { url: "https://picsum.photos/seed/himalayas/1200/800", hint: "himalayan mountain", label: "Majestic Himalayas" },
    { url: "https://picsum.photos/seed/tajmahal-hero/1200/800", hint: "taj mahal", label: "Timeless Heritage" },
    { url: "https://picsum.photos/seed/kerala-back/1200/800", hint: "kerala houseboat", label: "Serene Backwaters" },
    { url: "https://picsum.photos/seed/rajasthan-desert/1200/800", hint: "rajasthan desert", label: "Royal Deserts" },
    { url: "https://picsum.photos/seed/varanasi-spirit/1200/800", hint: "varanasi spiritual", label: "Spiritual Soul" },
  ]

  const featureImages = [
    { url: "https://picsum.photos/seed/indian-train/1200/600", hint: "indian train" },
    { url: "https://picsum.photos/seed/kerala-boat/1200/600", hint: "kerala houseboat" },
    { url: "https://picsum.photos/seed/jaipur-palace/1200/600", hint: "jaipur palace" },
    { url: "https://picsum.photos/seed/varanasi-ghats/1200/600", hint: "varanasi spiritual" },
    { url: "https://picsum.photos/seed/indian-market/1200/600", hint: "indian market" },
  ]

  return (
    <div className="space-y-16 animate-in fade-in duration-700 pb-20">
      {/* Hero Header Section */}
      <section className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-primary/10 via-background to-accent/5 border border-gray-100 shadow-sm">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-primary/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-accent/20 blur-[100px] rounded-full" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 md:p-16">
          <div className="flex flex-col gap-6">
            <Badge className="w-fit bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 px-4 py-1 text-sm font-bold">
              Namaste, {user?.displayName?.split(' ')[0] || 'Traveler'}!
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
              Incredible India, <br />
              <span className="text-primary font-bold">Planned by AI.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              ✨ Discover India like never before — from royal palaces to breathtaking hidden destinations.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="h-14 px-10 text-lg neon-glow bg-primary text-white font-bold transition-all hover:scale-105 active:scale-95">
                <Link href="/itinerary">Plan a Journey</Link>
              </Button>
              <Button variant="outline" asChild size="lg" className="h-14 px-10 text-lg glass border-gray-200 hover:bg-white transition-all">
                <Link href="/discovery">Explore States</Link>
              </Button>
            </div>
          </div>
          
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-full max-w-lg aspect-square rounded-[48px] overflow-hidden shadow-2xl border-8 border-white transform hover:rotate-0 transition-all duration-700 bg-white">
               <Carousel
                 plugins={[heroAutoplay.current]}
                 className="w-full h-full"
                 onMouseEnter={heroAutoplay.current.stop}
                 onMouseLeave={heroAutoplay.current.reset}
               >
                 <CarouselContent>
                   {heroImages.map((img, index) => (
                     <CarouselItem key={index} className="h-full">
                       <div className="relative h-full w-full">
                         <img 
                           src={img.url} 
                           alt={img.label} 
                           className="w-full h-full object-cover opacity-95 animate-in zoom-in duration-1000"
                           data-ai-hint={img.hint}
                         />
                         <div className="absolute bottom-6 left-6 z-20">
                           <Badge variant="secondary" className="glass bg-white/90 text-primary font-bold border-none shadow-lg">
                             {img.label}
                           </Badge>
                         </div>
                       </div>
                     </CarouselItem>
                   ))}
                 </CarouselContent>
               </Carousel>
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
               <div className="absolute -top-4 -right-4 h-24 w-24 bg-accent/10 blur-3xl rounded-full" />
               <div className="absolute -bottom-4 -left-4 h-24 w-24 bg-primary/10 blur-3xl rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Holistic India Full Box Section */}
      <section className="relative group overflow-hidden rounded-[40px] aspect-[21/9] lg:aspect-[21/7] shadow-2xl border border-gray-100 bg-gray-50">
        <img 
          src={PlaceHolderImages.find(img => img.id === 'india-holistic')?.imageUrl || "https://picsum.photos/seed/india-holistic/1200/800"} 
          alt="Holistic India" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          data-ai-hint="india spirituality"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-16 space-y-6 max-w-2xl">
          <Badge className="w-fit bg-accent text-accent-foreground font-bold px-4 py-1.5 rounded-full border-none shadow-lg animate-bounce">
            <Flower2 className="h-4 w-4 mr-2" />
            Holistic India
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
            Journey for the <span className="text-accent">Soul.</span>
          </h2>
          <p className="text-white/80 text-xl leading-relaxed">
            From the spiritual ghats of Varanasi to the peaceful Yoga retreats of Rishikesh. Experience the holistic heart of India.
          </p>
          <div className="flex gap-4 pt-4">
            <Button size="lg" className="bg-white text-black hover:bg-white/90 font-bold rounded-full h-14 px-10 transition-all hover:scale-105">
              Discover Wellness
            </Button>
          </div>
        </div>
      </section>

      {/* Main Core Features */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="glass-card group border-none bg-white shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="relative aspect-[21/9] overflow-hidden">
              <Carousel
                plugins={[journeyAutoplay.current]}
                className="w-full h-full"
                onMouseEnter={journeyAutoplay.current.stop}
                onMouseLeave={journeyAutoplay.current.reset}
              >
                <CarouselContent>
                  {featureImages.map((img, index) => (
                    <CarouselItem key={index} className="h-full">
                      <div className="relative h-full w-full">
                        <img 
                          src={img.url} 
                          alt="Incredible India Travel" 
                          className="w-full h-full object-cover"
                          data-ai-hint={img.hint}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8 z-10">
                 <h2 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                   <TrainFront className="h-8 w-8 text-primary" />
                   Grand Journeys
                 </h2>
                 <p className="text-white/80 max-w-lg">From the legendary Indian Railways to luxury heritage stays, explore the vibrant heart of the subcontinent with AI-powered planning.</p>
              </div>
            </div>
            <CardContent className="p-8 flex justify-between items-center bg-white">
               <div className="flex gap-8">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-primary uppercase tracking-widest">Destinations</p>
                    <p className="text-2xl font-bold">28 States</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-accent uppercase tracking-widest">Heritage Sites</p>
                    <p className="text-2xl font-bold">40+ UNESCO</p>
                  </div>
               </div>
               <Button asChild className="bg-primary text-white rounded-full h-12 w-12 p-0 shadow-lg hover:scale-110 transition-transform">
                  <Link href="/itinerary"><ArrowRight /></Link>
               </Button>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="glass-card border-none bg-white p-8 space-y-4 hover:translate-y-[-4px] transition-all shadow-md">
               <div className="h-14 w-14 rounded-2xl bg-secondary/10 flex items-center justify-center">
                  <Wallet className="h-7 w-7 text-secondary" />
               </div>
               <h3 className="text-2xl font-bold">Budget Master</h3>
               <p className="text-muted-foreground">Monitor every rupee. track spending across hotels, street food, and local transport.</p>
               <Button variant="link" asChild className="p-0 h-auto text-secondary font-bold hover:no-underline group">
                 <Link href="/budget" className="flex items-center">Track Expenses <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" /></Link>
               </Button>
            </Card>

            <Card className="glass-card border-none bg-white p-8 space-y-4 hover:translate-y-[-4px] transition-all shadow-md">
               <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Compass className="h-7 w-7 text-accent" />
               </div>
               <h3 className="text-2xl font-bold">Hidden Gems</h3>
               <p className="text-muted-foreground">Find the quietest tea gardens in Munnar or the ancient stepwells of Gujarat.</p>
               <Button variant="link" asChild className="p-0 h-auto text-accent font-bold hover:no-underline group">
                 <Link href="/discovery" className="flex items-center">Discover Places <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" /></Link>
               </Button>
            </Card>
          </div>
        </div>

        {/* Side Panel: Insights & Trends */}
        <div className="space-y-8">
          <Card className="glass-card border-none bg-primary/5 shadow-none p-6">
            <CardHeader className="p-0 pb-6">
              <CardTitle className="flex items-center gap-3 text-xl font-bold">
                <TrendingUp className="h-5 w-5 text-primary" />
                Trending in India
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
              {[
                { state: "Uttar Pradesh", spot: "Agra Heritage Trail", rating: 5.0, img: "https://picsum.photos/seed/taj-view/100/100" },
                { state: "Punjab", spot: "Amritsar Food Walk", rating: 4.9, img: "https://picsum.photos/seed/golden-temple/100/100" },
                { state: "Kerala", spot: "Alleppey Houseboats", rating: 4.9, img: "https://picsum.photos/seed/kerala-back/100/100" },
                { state: "Rajasthan", spot: "Jaipur Palace Tour", rating: 5.0, img: "https://picsum.photos/seed/hawa-mahal/100/100" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-white/60 hover:bg-white transition-all cursor-pointer group border border-transparent hover:border-primary/10 shadow-sm">
                   <img src={item.img} alt={item.spot} className="h-14 w-14 rounded-xl object-cover" />
                   <div className="flex-1">
                      <p className="text-xs font-bold text-primary">{item.state}</p>
                      <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{item.spot}</p>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                         <Star className="h-3 w-3 fill-accent text-accent" /> {item.rating} • Trending
                      </div>
                   </div>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4 h-11 glass border-primary/20 hover:bg-white" asChild>
                <Link href="/map">View Live Travel Map</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-none bg-accent/5 p-6 shadow-none">
             <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                   <Info className="h-5 w-5 text-accent" />
                </div>
                <h4 className="font-bold">Travel Safety</h4>
             </div>
             <p className="text-sm text-muted-foreground italic leading-relaxed">
               "When traveling between cities, consider the extensive Indian Railways network for an authentic and scenic experience. Book in advance!"
             </p>
          </Card>
        </div>
      </div>

      {/* Iconic States of India Gallery */}
      <section className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold tracking-tight text-foreground">Iconic Landscapes of India</h2>
            <p className="text-xl text-muted-foreground">From majestic peaks to coastal paradises. Where will yours begin?</p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80 font-bold" asChild>
            <Link href="/discovery" className="flex items-center gap-2">Explore All 28 States <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PlaceHolderImages.filter(img => !['india-map', 'hero-travel-mountain', 'india-holistic', 'india-collage'].includes(img.id)).map((state, idx) => (
            <Card key={state.id} className="group relative aspect-[4/5] overflow-hidden rounded-[32px] border-none shadow-2xl cursor-pointer bg-gray-100">
              <img 
                src={state.imageUrl} 
                alt={state.id} 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={state.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 space-y-4">
                <Badge className="bg-primary text-white font-bold px-3 py-1 border-none">
                  {state.id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </Badge>
                <h3 className="text-4xl font-bold text-white group-hover:text-primary transition-colors">
                  {state.id.includes('taj') ? 'Uttar Pradesh' : 
                   state.id.includes('golden') ? 'Punjab' : 
                   state.id.includes('mahabodhi') ? 'Bihar' : 
                   state.id.includes('dal') ? 'Jammu & Kashmir' : 
                   state.id.includes('mountains') ? 'Himachal Pradesh' : 
                   state.id.includes('kerala') ? 'Kerala' : 
                   state.id.includes('palace') ? 'Rajasthan' : 
                   state.id.includes('beach') ? 'Goa' : 
                   state.id.includes('ladakh') ? 'Ladakh' : 
                   state.id.includes('sikkim') ? 'Sikkim' : 
                   state.id.includes('roots') ? 'Meghalaya' : 'India'}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed line-clamp-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {state.description}
                </p>
                <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                   <Button size="sm" variant="outline" className="text-white border-white/40 hover:bg-white hover:text-primary font-bold rounded-full">
                     See Destinations <ArrowRight className="ml-2 h-4 w-4" />
                   </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-primary rounded-[40px] opacity-10 pointer-events-none" />
        <Card className="glass-card border-none bg-gradient-to-r from-primary to-accent p-12 md:p-20 text-center space-y-8 relative overflow-hidden rounded-[40px] shadow-2xl">
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-[60px]" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-[60px]" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-white">Your Indian adventure starts here.</h2>
            <p className="text-white/90 text-xl md:text-2xl max-w-3xl mx-auto">
              Join thousands of travelers exploring India smarter, cheaper, and better with TripGeniusAI.
            </p>
            <div className="flex justify-center gap-6 pt-6">
              <Button size="lg" className="h-16 px-12 text-xl bg-white text-primary hover:bg-white/90 font-bold rounded-full shadow-2xl transition-all hover:scale-105" asChild>
                <Link href="/itinerary">Start Planning Free</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}
