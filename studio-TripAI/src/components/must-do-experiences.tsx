
"use client"

import * as React from "react"
import { Heart, Star, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
} from "@/components/ui/carousel"

const experiences = [
  {
    id: 1,
    location: "Bangkok",
    title: "Half-Day Railway Market and Floating Market Tour in Thailand",
    rating: 4.5,
    reviews: "2,367",
    price: "₹1,526",
    img: "https://picsum.photos/seed/bangkok/600/800"
  },
  {
    id: 2,
    location: "Panjim",
    title: "Fontainhas Heritage Walk by Make It Happen",
    rating: 4.9,
    reviews: "2,874",
    price: "₹1,400",
    img: "https://picsum.photos/seed/panjim/600/800"
  },
  {
    id: 3,
    location: "Hanoi",
    title: "Ninh Binh Day Tour from Hanoi with Tam Coc Boat Trip & Mua Cave",
    rating: 4.9,
    reviews: "4,009",
    price: "₹3,728",
    img: "https://picsum.photos/seed/hanoi/600/800"
  },
  {
    id: 4,
    location: "Ho Chi Minh City",
    title: "Small Group Cu Chi Tunnels and Mekong Delta Tour from Ho Chi Minh",
    rating: 4.9,
    reviews: "6,558",
    price: "₹4,415",
    img: "https://picsum.photos/seed/hcmc/600/800"
  },
  {
    id: 5,
    location: "Kyoto",
    title: "Private Gion District Cultural Walking Tour",
    rating: 4.8,
    reviews: "1,120",
    price: "₹5,200",
    img: "https://picsum.photos/seed/kyoto2/600/800"
  }
]

export function MustDoExperiences() {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-foreground">Must-dos in amazing places</h2>
        <p className="text-muted-foreground">Experiences we think you&apos;ll love</p>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {experiences.map((exp) => (
            <CarouselItem key={exp.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
              <Card className="border-none shadow-none group cursor-pointer bg-transparent">
                <CardContent className="p-0 space-y-3">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-100">
                    <img
                      src={exp.img}
                      alt={exp.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/80 backdrop-blur-sm text-foreground hover:bg-white hover:text-destructive transition-colors"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Badge variant="secondary" className="bg-gray-100 text-[10px] font-medium hover:bg-gray-200">
                      {exp.location}
                    </Badge>
                    <h3 className="font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    
                    <div className="flex items-center gap-1.5">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`h-2.5 w-2.5 rounded-full ${i < Math.floor(exp.rating) ? 'bg-emerald-600' : 'bg-gray-200'}`} 
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">({exp.reviews})</span>
                    </div>

                    <p className="text-sm font-bold text-foreground">
                      from {exp.price} <span className="font-normal text-muted-foreground">per adult</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext className="hidden lg:flex -right-12" />
      </Carousel>
    </section>
  )
}
