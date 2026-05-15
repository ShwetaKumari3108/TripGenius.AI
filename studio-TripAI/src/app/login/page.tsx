"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth, useUser } from "@/firebase"
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"
import { Logo } from "@/components/ui/logo"

export default function LoginPage() {
  const { user, loading: authLoading } = useUser()
  const auth = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [signingIn, setSigningIn] = useState(false)

  useEffect(() => {
    if (user && !authLoading) {
      router.push("/dashboard")
    }
  }, [user, authLoading, router])

  const handleGoogleLogin = async () => {
    if (!auth) return
    setSigningIn(true)
    const provider = new GoogleAuthProvider()
    try {
      await signInWithPopup(auth, provider)
      router.push("/dashboard")
    } catch (error: any) {
      toast({
        title: "Authentication Failed",
        description: error.message || "Failed to sign in with Google.",
        variant: "destructive",
      })
    } finally {
      setSigningIn(false)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full -top-40 -left-40 w-[600px] h-[600px] pointer-events-none" />
      <div className="absolute inset-0 bg-accent/5 blur-[120px] rounded-full -bottom-40 -right-40 w-[600px] h-[600px] pointer-events-none" />
      
      <Card className="max-w-md w-full glass-card border-none shadow-2xl relative z-10">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center mb-2">
            <Logo className="scale-125" />
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight text-foreground">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-lg">
            Sign in to access your saved Indian journeys.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button 
            onClick={handleGoogleLogin} 
            disabled={signingIn}
            className="w-full h-14 bg-white hover:bg-gray-50 text-black border-gray-200 border-2 shadow-sm font-semibold flex items-center justify-center gap-3 transition-all active:scale-95"
          >
            {signingIn ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="h-5 w-5" />
            )}
            Continue with Google
          </Button>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground">Secure Authentication</span>
            </div>
          </div>
          
          <Button variant="ghost" asChild className="w-full h-12 text-muted-foreground">
            <Link href="/">Back to Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
