
"use client"

import { useUser, useAuth } from "@/firebase"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Settings, User, Bell, Shield, LogOut, ChevronRight } from "lucide-react"
import { signOut } from "firebase/auth"
import { useRouter } from "next/navigation"

export default function SettingsPage() {
  const { user } = useUser()
  const auth = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    if (!auth) return
    await signOut(auth)
    router.push("/")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <Settings className="h-10 w-10 text-primary" />
          Settings & Account
        </h1>
        <p className="text-muted-foreground">Manage your profile and travel preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 space-y-2">
          {[
            { name: "Profile", icon: User, active: true },
            { name: "Notifications", icon: Bell },
            { name: "Privacy & Security", icon: Shield },
          ].map((item) => (
            <Button
              key={item.name}
              variant={item.active ? "secondary" : "ghost"}
              className="w-full justify-start gap-3 h-11"
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Button>
          ))}
          <Separator className="my-4" />
          <Button variant="ghost" onClick={handleLogout} className="w-full justify-start gap-3 h-11 text-destructive hover:text-destructive hover:bg-destructive/10">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        <div className="md:col-span-3 space-y-6">
          <Card className="glass-card border-none bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>How others see you on TripGeniusAI.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-primary/10 shadow-xl">
                  <img 
                    src={user?.photoURL || "https://picsum.photos/seed/user/200/200"} 
                    alt="Profile" 
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <Button variant="outline" className="glass h-9 px-4">Change Photo</Button>
                  <p className="text-xs text-muted-foreground">JPG, GIF or PNG. Max size 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input id="displayName" defaultValue={user?.displayName || ""} className="glass bg-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" defaultValue={user?.email || ""} readOnly className="glass bg-gray-50" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Traveler Bio</Label>
                <textarea 
                  id="bio" 
                  placeholder="Tell us about your travel style..." 
                  className="w-full min-h-[100px] rounded-xl border border-gray-200 bg-white p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary text-white neon-glow">Save Profile Changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Travel Preferences</CardTitle>
              <CardDescription>Customize your AI generation parameters.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Preferred Travel Mode", value: "Trains & Public Transport" },
                { label: "Dietary Restrictions", value: "None" },
                { label: "Default Budget Level", value: "Mid-range (₹₹)" },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 cursor-pointer group">
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-foreground">{pref.label}</p>
                    <p className="text-xs text-muted-foreground">{pref.value}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
