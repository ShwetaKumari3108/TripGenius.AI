
"use client"

import { Logo } from "@/components/ui/logo"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { 
  Home, 
  Calendar, 
  Compass, 
  Bookmark, 
  Wallet, 
  Star, 
  Map as MapIcon, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Menu
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/firebase"
import { signOut } from "firebase/auth"
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const menuItems = [
  { name: "Dashboard", icon: Home, href: "/dashboard" },
  { name: "Itinerary Gen", icon: Calendar, href: "/itinerary" },
  { name: "My Trips", icon: Bookmark, href: "/trips" },
  { name: "Discover", icon: Compass, href: "/discovery" },
  { name: "Map Hub", icon: MapIcon, href: "/map" },
  { name: "Budget", icon: Wallet, href: "/budget" },
  { name: "Reviews", icon: Star, href: "/reviews" },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const auth = useAuth()
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    if (!auth) return
    try {
      await signOut(auth)
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="transition-opacity hover:opacity-80">
              <Logo />
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map((item) => (
                <Button
                  key={item.name}
                  variant="ghost"
                  asChild
                  className={`h-9 px-3 text-sm font-medium transition-colors hover:text-primary ${
                    pathname === item.href ? "text-primary bg-primary/5 font-semibold" : "text-muted-foreground"
                  }`}
                >
                  <Link href={item.href}>
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.name}
                  </Link>
                </Button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Bar (Desktop) */}
            <div className="relative hidden xl:block w-48">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search..." 
                className="h-8 pl-9 text-xs glass border-gray-200 focus-visible:ring-primary"
              />
            </div>

            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:bg-gray-100">
              <Bell className="h-5 w-5" />
            </Button>
            
            <div className="flex items-center gap-1 border-l border-gray-100 ml-2 pl-3">
              <Button variant="ghost" size="icon" asChild className={`h-9 w-9 ${pathname === '/settings' ? 'text-primary' : 'text-muted-foreground'}`}>
                <Link href="/settings">
                  <Settings className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" onClick={handleLogout} className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/5">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>

            {/* Mobile Menu Trigger */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] p-0">
                <div className="flex flex-col h-full bg-white">
                  <div className="p-6 border-b border-gray-100">
                    <Logo />
                  </div>
                  <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                    {menuItems.map((item) => (
                      <Button
                        key={item.name}
                        variant="ghost"
                        asChild
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`w-full justify-start h-12 px-4 text-sm font-medium ${
                          pathname === item.href ? "text-primary bg-primary/5" : "text-muted-foreground"
                        }`}
                      >
                        <Link href={item.href}>
                          <item.icon className="mr-3 h-4 w-4" />
                          {item.name}
                        </Link>
                      </Button>
                    ))}
                    <div className="my-4 border-t border-gray-100" />
                    <Button
                      variant="ghost"
                      asChild
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`w-full justify-start h-12 px-4 text-sm font-medium ${
                        pathname === '/settings' ? "text-primary bg-primary/5" : "text-muted-foreground"
                      }`}
                    >
                      <Link href="/settings">
                        <Settings className="mr-3 h-4 w-4" />
                        Settings
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setIsMobileMenuOpen(false)
                        handleLogout()
                      }}
                      className="w-full justify-start h-12 px-4 text-sm font-medium text-destructive hover:bg-destructive/5"
                    >
                      <LogOut className="mr-3 h-4 w-4" />
                      Logout
                    </Button>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 bg-white p-6 md:p-10 mx-auto w-full max-w-[1440px]">
        {children}
      </main>
    </div>
  )
}
