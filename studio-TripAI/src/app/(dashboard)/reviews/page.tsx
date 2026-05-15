"use client"

import { useState } from "react"
import { Star, MessageSquare, ThumbsUp, Camera, Search, Filter, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const mockReviews = [
  {
    id: 1,
    user: "Elena R.",
    avatar: "https://picsum.photos/seed/user1/100/100",
    location: "Shibuya Sky, Tokyo",
    rating: 5,
    date: "2 days ago",
    content: "The sunset view from Shibuya Sky is absolutely breathtaking. TripGeniusAI recommended the 5:30 PM slot and it was perfect! Definitely book in advance.",
    images: ["https://picsum.photos/seed/view1/400/300"],
    likes: 42,
    comments: 5
  },
  {
    id: 2,
    user: "Marcus T.",
    avatar: "https://picsum.photos/seed/user2/100/100",
    location: "Le Marais, Paris",
    rating: 4,
    date: "1 week ago",
    content: "Found some amazing hidden bakeries in Le Marais thanks to the AI discovery tool. The atmosphere here is unbeatable. A bit crowded on weekends though.",
    images: ["https://picsum.photos/seed/pastry/400/300", "https://picsum.photos/seed/street/400/300"],
    likes: 28,
    comments: 2
  }
]

export default function ReviewsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <Star className="h-10 w-10 text-yellow-500 fill-yellow-500" />
            Community Reviews
          </h1>
          <p className="text-muted-foreground">Share your experiences and discover insights from fellow TripGeniusAI travelers.</p>
        </div>
        <Button className="neon-glow bg-primary text-white">
          <Plus className="h-4 w-4 mr-2" /> Write a Review
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search reviews by location or keywords..." 
            className="pl-10 glass bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="glass bg-white border-gray-200">
          <Filter className="h-4 w-4 mr-2" /> Filter
        </Button>
      </div>

      <div className="space-y-6">
        {mockReviews.map((review) => (
          <Card key={review.id} className="glass-card border-none overflow-hidden bg-white shadow-sm">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/10">
                    <AvatarImage src={review.avatar} />
                    <AvatarFallback>{review.user[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{review.user}</h3>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-200"}`} 
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5">
                    {review.location}
                  </Badge>
                </div>
                <p className="text-foreground/90 leading-relaxed text-lg">
                  "{review.content}"
                </p>
              </div>

              {review.images.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {review.images.map((img, i) => (
                    <div key={i} className="relative h-48 rounded-2xl overflow-hidden border border-gray-100">
                      <img src={img} alt="Review" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-6 pt-2 border-t border-gray-100">
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <ThumbsUp className="h-4 w-4" />
                  {review.likes} Helpful
                </button>
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <MessageSquare className="h-4 w-4" />
                  {review.comments} Comments
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
