"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Logo } from "@/components/ui/logo"
import { BrandPattern } from "@/components/ui/brand-pattern"
import { supabase } from "@/lib/supabase"
import { Loader2 } from "lucide-react"

interface LoginFormProps {
  type: "user" | "admin"
}

export function LoginForm({ type }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const router = useRouter()
  const isAdmin = type === "admin"

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error
      if (!data.user) throw new Error("No user returned after login.")

      // fetch role from app_users
      let { data: userData, error: userError } = await supabase
        .from("app_users")
        .select("role")
        .eq("id", data.user.id)
        .single()

      if (userError && userError.code === "PGRST116") {
        // insert if not exists
        const { error: insertError } = await supabase.from("app_users").insert([
          {
            id: data.user.id,
            email: data.user.email,
            full_name: data.user.user_metadata.full_name,
            phone: data.user.user_metadata.phone,
            role: "user", // default
          },
        ])

        if (insertError) throw insertError

        // re-fetch role
        ;({ data: userData, error: userError } = await supabase
          .from("app_users")
          .select("role")
          .eq("id", data.user.id)
          .single())
      }

      if (userError) throw userError
      if (!userData) throw new Error("User data not found")

      // role validation
      if (type === "admin" && userData.role !== "admin") {
        setError("Access denied. Admin privileges required.")
        await supabase.auth.signOut()
        return
      }
      if (type === "user" && userData.role !== "user") {
        setError("Access denied. User account required.")
        await supabase.auth.signOut()
        return
      }

      // redirect
      if (type === "admin") {
        router.push("/admin/dashboard")
      } else {
        router.push("/dashboard")
      }
    } catch (err: any) {
      setError(err.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 relative overflow-hidden">
      <BrandPattern variant="subtle" />
      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <Logo size="lg" className="justify-center mb-4" />
        </div>

        <Card className="shadow-lg border-0 relative overflow-hidden">
          <BrandPattern variant="subtle" />
          <CardHeader className="space-y-1 pb-6 relative">
            <CardTitle className="text-2xl font-bold text-center">
              {isAdmin ? "Admin Access Required" : "Welcome Back to Annam Travels"}
            </CardTitle>
            <CardDescription className="text-center text-gray-600">
              {isAdmin
                ? "Please log in to manage travel bookings."
                : "Log in to manage your bookings effortlessly."}
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">{isAdmin ? "Admin Email" : "Email Address"}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={isAdmin ? "admin@annamtravels.com" : "your@email.com"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full h-11" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : isAdmin ? (
                  "Access Admin Panel"
                ) : (
                  "Log In"
                )}
              </Button>
            </form>

            {!isAdmin && (
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                  Don&apos;t have an account?{" "}
                  <a href="/register" className="text-primary hover:text-primary/80 font-medium">
                    Sign up
                  </a>
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
