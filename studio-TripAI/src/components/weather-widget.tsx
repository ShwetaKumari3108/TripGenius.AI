"use client"

import { Cloud, CloudRain, Sun, Thermometer, Wind, Droplets } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function WeatherWidget({ city = "Paris" }: { city?: string }) {
  return (
    <Card className="glass-card border-none overflow-hidden h-full bg-white shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2 text-foreground">
            <Cloud className="h-5 w-5 text-primary" />
            Weather in {city}
          </CardTitle>
          <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-bold">LIVE</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 neon-glow">
                <Sun className="h-10 w-10 text-accent" />
              </div>
              <div>
                <span className="text-4xl font-bold text-foreground">24°C</span>
                <p className="text-sm text-muted-foreground">Sunny & Clear</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
              <Wind className="h-4 w-4 text-primary" />
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground">Wind Speed</span>
                <span className="text-sm font-medium text-foreground">12 km/h</span>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
              <Droplets className="h-4 w-4 text-secondary" />
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground">Humidity</span>
                <span className="text-sm font-medium text-foreground">45%</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-[10px] text-muted-foreground px-1">
              <span>Morning</span>
              <span>Afternoon</span>
              <span>Evening</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden relative">
              <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
