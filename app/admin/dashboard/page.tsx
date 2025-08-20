"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AdminNav } from "@/components/admin/admin-nav"
import { Sidebar } from "@/components/admin/sidebar"
import { StatsCards } from "@/components/admin/stats-cards"
import { BookingsTable } from "@/components/admin/bookings-table"
import { VehiclesTable } from "@/components/admin/vehicles-table"
import { BrandPattern } from "@/components/ui/brand-pattern"
import { supabase } from "@/lib/supabase"
import { Loader2 } from "lucide-react"

export default function AdminDashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    totalVehicles: 0,
    totalUsers: 0,
    totalRevenue: 0,
  })
  const [recentBookings, setRecentBookings] = useState<any[]>([])
  const [vehicles, setVehicles] = useState<any[]>([])

  useEffect(() => {
    checkAdminUser()
  }, [])

  const checkAdminUser = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/admin/login")
        return
      }

      // Fetch user details and verify admin role
      const { data: userData, error } = await supabase.from("app_users").select("*").eq("id", user.id).single()

      if (error) throw error

      if (userData.role !== "admin") {
        router.push("/admin/login")
        return
      }

      setUser(userData)
      await fetchDashboardData()
    } catch (error) {
      console.error("Error checking admin user:", error)
      router.push("/admin/login")
    } finally {
      setLoading(false)
    }
  }

  const fetchDashboardData = async () => {
    try {
      // Fetch stats
      const [bookingsResult, vehiclesResult, usersResult] = await Promise.all([
        supabase.from("bookings").select("total_amount, booking_status"),
        supabase.from("vehicles").select("is_available"),
        supabase.from("app_users").select("id").eq("role", "user"),
      ])

      const bookings = bookingsResult.data || []
      const vehicles = vehiclesResult.data || []
      const users = usersResult.data || []

      const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.total_amount || 0), 0)
      const pendingBookings = bookings.filter((b) => b.booking_status === "pending").length
      const activeVehicles = vehicles.filter((v) => v.is_available).length

      setStats({
        totalBookings: bookings.length,
        pendingBookings,
        totalVehicles: activeVehicles,
        totalUsers: users.length,
        totalRevenue,
      })

      // Fetch recent bookings with user and vehicle details
     const { data: recentBookingsData, error: bookingsError } = await supabase
  .from("bookings")
  .select(
    `
    *,
    app_users:user_id(full_name, email),
    vehicles:vehicle_id(vehicle_name, vehicle_type)
  `,
  )
  .order("created_at", { ascending: false })
  .limit(10)

      if (bookingsError) throw bookingsError
      setRecentBookings(recentBookingsData || [])

      // Fetch vehicles
      const { data: vehiclesData, error: vehiclesError } = await supabase
        .from("vehicles")
        .select("*")
        .order("vehicle_type", { ascending: true })

      if (vehiclesError) throw vehiclesError
      setVehicles(vehiclesData || [])
    } catch (error) {
  console.error("Error fetching dashboard data:", error, JSON.stringify(error));
}
  }

  const handleBookingStatusUpdate = (bookingId: string, newStatus: string) => {
    setRecentBookings((prev) =>
      prev.map((booking) => (booking.id === bookingId ? { ...booking, booking_status: newStatus } : booking)),
    )
    // Update stats if needed
    fetchDashboardData()
  }

  const handleVehicleAvailabilityUpdate = (vehicleId: string, isAvailable: boolean) => {
    setVehicles((prev) =>
      prev.map((vehicle) => (vehicle.id === vehicleId ? { ...vehicle, is_available: isAvailable } : vehicle)),
    )
    // Update stats
    fetchDashboardData()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b relative overflow-hidden">
          <BrandPattern variant="subtle" />
          <div className="flex justify-between items-center px-6 py-4 relative">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user?.full_name}</p>
            </div>
            <AdminNav user={user} />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 relative">
          <div className="space-y-6">
            {/* Stats Cards */}
            <StatsCards stats={stats} />

            {/* Main Content Tabs */}
            <Tabs defaultValue="bookings" className="space-y-4">
              <TabsList>
                <TabsTrigger value="bookings">Recent Bookings</TabsTrigger>
                <TabsTrigger value="vehicles">Vehicle Management</TabsTrigger>
              </TabsList>

              <TabsContent value="bookings" className="space-y-4">
                <Card className="relative overflow-hidden">
                  <BrandPattern variant="subtle" />
                  <CardHeader className="relative">
                    <CardTitle>Recent Bookings</CardTitle>
                    <CardDescription>Latest booking requests and their current status</CardDescription>
                  </CardHeader>
                  <CardContent className="relative">
                    <BookingsTable bookings={recentBookings} onStatusUpdate={handleBookingStatusUpdate} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="vehicles" className="space-y-4">
                <Card className="relative overflow-hidden">
                  <BrandPattern variant="subtle" />
                  <CardHeader className="relative">
                    <CardTitle>Vehicle Fleet</CardTitle>
                    <CardDescription>Manage your vehicle inventory and availability</CardDescription>
                  </CardHeader>
                  <CardContent className="relative">
                    <VehiclesTable vehicles={vehicles} onAvailabilityUpdate={handleVehicleAvailabilityUpdate} />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
