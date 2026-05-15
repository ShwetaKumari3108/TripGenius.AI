"use client"

import * as React from "react"
import { 
  Compass, 
  Map as MapIcon, 
  Calendar, 
  Wallet, 
  Star, 
  Settings, 
  LogOut, 
  Home,
  Bookmark,
} from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/firebase"
import { signOut } from "firebase/auth"
import { Logo } from "@/components/ui/logo"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"

const menuItems = [
  { name: "Dashboard", icon: Home, href: "/dashboard" },
  { name: "Itinerary Gen", icon: Calendar, href: "/itinerary" },
  { name: "Discover", icon: Compass, href: "/discovery" },
  { name: "My Trips", icon: Bookmark, href: "/trips" },
  { name: "Budget", icon: Wallet, href: "/budget" },
  { name: "Reviews", icon: Star, href: "/reviews" },
  { name: "Map Hub", icon: MapIcon, href: "/map" },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const auth = useAuth()
  const router = useRouter()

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
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="transition-opacity hover:opacity-80">
          <Logo className="group-data-[collapsible=icon]:hidden px-2" />
          <div className="hidden group-data-[collapsible=icon]:flex h-10 w-10 items-center justify-center">
             <Logo iconOnly />
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="px-2 pt-4">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.name}
                className="transition-all duration-200"
              >
                <Link href={item.href}>
                  <item.icon className={pathname === item.href ? "text-accent" : ""} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SidebarSeparator className="mb-4" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings" asChild isActive={pathname === "/settings"}>
              <Link href="/settings">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton 
              tooltip="Logout" 
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={handleLogout}
            >
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
