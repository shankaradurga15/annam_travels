"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AdminNav } from "@/components/admin/admin-nav"
import { Sidebar } from "@/components/admin/sidebar"
import { BookingsTable } from "@/components/admin/bookings-table"
import { supabase } from "@/lib/supabase"
import { Loader2, Search } from "lucide-react"

export default function AdminBookingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [bookings, setBookings] = useState<any[]>([])
  const [filteredBookings, setFilteredBookings] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  useEffect(() => {
    checkAdminUser()
  }, [])

  useEffect(() => {
    filterBookings()
  }, [bookings, searchTerm, statusFilter])

  const checkAdminUser = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/admin/login")
        return
      }

      const { data: userData, error } = await supabase.from("app_users").select("*").eq("id", user.id).single()

      if (error) throw error

      if (userData.role !== "admin") {
        router.push("/admin/login")
        return
      }

      setUser(userData)
      await fetchBookings()
    } catch (error) {
      console.error("Error checking admin user:", error)
      router.push("/admin/login")
    } finally {
      setLoading(false)
    }
  }

  const fetchBookings = async () => {
    try {
      const { data, error } = await supabase
        .from("bookings")
        .select(
          `
          *,
          app_users!inner(full_name, email),
          vehicles!inner(vehicle_name, vehicle_type)
        `,
        )
        .order("created_at", { ascending: false })

      if (error) throw error
      setBookings(data || [])
    } catch (error) {
      console.error("Error fetching bookings:", error)
    }
  }

  const filterBookings = () => {
    let filtered = bookings

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (booking) =>
          booking.users.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.users.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.from_location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.to_location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.vehicles.vehicle_name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((booking) => booking.booking_status === statusFilter)
    }

    setFilteredBookings(filtered)
  }

  const handleBookingStatusUpdate = (bookingId: string, newStatus: string) => {
    setBookings((prev) =>
      prev.map((booking) => (booking.id === bookingId ? { ...booking, booking_status: newStatus } : booking)),
    )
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
        <header className="bg-white shadow-sm border-b">
          <div className="flex justify-between items-center px-6 py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Bookings Management</h1>
              <p className="text-gray-600">Manage all customer bookings</p>
            </div>
            <AdminNav user={user} />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Card>
            <CardHeader>
              <CardTitle>All Bookings</CardTitle>
              <CardDescription>View and manage customer booking requests</CardDescription>

              {/* Filters */}
              <div className="flex gap-4 mt-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search bookings..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <BookingsTable bookings={filteredBookings} onStatusUpdate={handleBookingStatusUpdate} />
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
