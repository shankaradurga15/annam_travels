"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { UserNav } from "@/components/dashboard/user-nav"
import { VehicleSelector } from "@/components/booking/vehicle-selector"
import { LocationSelector } from "@/components/booking/location-selector"
import { DateTimeSelector } from "@/components/booking/datetime-selector"
import { BookingSummary } from "@/components/booking/booking-summary"
import { Logo } from "@/components/ui/logo"
import { BrandPattern } from "@/components/ui/brand-pattern"
import { supabase } from "@/lib/supabase"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [vehicles, setVehicles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // Booking form state
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null)
  const [fromState, setFromState] = useState("")
  const [toState, setToState] = useState("")
  const [fromLocation, setFromLocation] = useState("")
  const [toLocation, setToLocation] = useState("")
  const [journeyDate, setJourneyDate] = useState("")
  const [journeyTime, setJourneyTime] = useState("")
  const [returnDate, setReturnDate] = useState("")
  const [returnTime, setReturnTime] = useState("")
  const [isRoundTrip, setIsRoundTrip] = useState(false)
  const [passengerCount, setPassengerCount] = useState(1)
  const [specialRequirements, setSpecialRequirements] = useState("")
  const [contactPhone, setContactPhone] = useState("")
  const [estimatedDistance, setEstimatedDistance] = useState(100) // Default estimate

  useEffect(() => {
    checkUser()
    fetchVehicles()
  }, [])

  const checkUser = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/login")
        return
      }

      // Fetch user details from our users table
      const { data: userData, error } = await supabase.from("app_users").select("*").eq("id", user.id).single()

      if (error) throw error

      setUser(userData)
      setContactPhone(userData.phone || "")
    } catch (error) {
      console.error("Error fetching user:", error)
      router.push("/login")
    } finally {
      setLoading(false)
    }
  }

  const fetchVehicles = async () => {
    try {
      const { data, error } = await supabase
        .from("vehicles")
        .select("*")
        .eq("is_available", true)
        .order("vehicle_type", { ascending: true })

      if (error) throw error
      setVehicles(data || [])
    } catch (error) {
      console.error("Error fetching vehicles:", error)
    }
  }

  const calculateTotalAmount = () => {
    if (!selectedVehicle) return 0

    let total = selectedVehicle.base_price + estimatedDistance * selectedVehicle.price_per_km

    if (isRoundTrip) {
      total *= 2
    }

    return total
  }

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()
    setBookingLoading(true)
    setError("")
    setSuccess("")

    try {
      if (!selectedVehicle || !fromState || !toState || !fromLocation || !toLocation || !journeyDate || !journeyTime) {
        throw new Error("Please fill in all required fields")
      }

      if (isRoundTrip && (!returnDate || !returnTime)) {
        throw new Error("Please fill in return date and time for round trip")
      }

      const bookingData = {
        user_id: user.id,
        vehicle_id: selectedVehicle.id,
        from_state_id: fromState,
        to_state_id: toState,
        from_location: fromLocation,
        to_location: toLocation,
        journey_date: journeyDate,
        journey_time: journeyTime,
        return_date: isRoundTrip ? returnDate : null,
        return_time: isRoundTrip ? returnTime : null,
        passenger_count: passengerCount,
        total_distance_km: estimatedDistance,
        total_amount: calculateTotalAmount(),
        special_requirements: specialRequirements,
        contact_phone: contactPhone,
        booking_status: "pending",
      }

      const { data, error } = await supabase.from("bookings").insert([bookingData]).select().single()

      if (error) throw error

      setSuccess("Booking submitted successfully! We'll contact you shortly to confirm.")

      // Reset form
      setSelectedVehicle(null)
      setFromState("")
      setToState("")
      setFromLocation("")
      setToLocation("")
      setJourneyDate("")
      setJourneyTime("")
      setReturnDate("")
      setReturnTime("")
      setIsRoundTrip(false)
      setPassengerCount(1)
      setSpecialRequirements("")
    } catch (error: any) {
      setError(error.message || "Booking failed")
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b relative">
        <BrandPattern variant="subtle" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-16">
            <Logo size="md" />
            <UserNav user={user} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Welcome back, {user?.full_name}!</h2>
          <p className="text-gray-600 mt-2">Book your next journey with ease</p>
        </div>

        <form onSubmit={handleBooking}>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Booking Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Vehicle Selection */}
              <Card className="relative overflow-hidden">
                <BrandPattern variant="subtle" />
                <CardHeader className="relative">
                  <CardTitle>Step 1: Choose Your Vehicle</CardTitle>
                  <CardDescription>Select from our fleet of cars, vans, and buses</CardDescription>
                </CardHeader>
                <CardContent className="relative">
                  <VehicleSelector
                    vehicles={vehicles}
                    selectedVehicle={selectedVehicle}
                    onSelectVehicle={setSelectedVehicle}
                  />
                </CardContent>
              </Card>

              {/* Location Selection */}
              <Card className="relative overflow-hidden">
                <BrandPattern variant="subtle" />
                <CardHeader className="relative">
                  <CardTitle>Step 2: Journey Route</CardTitle>
                  <CardDescription>Select your departure and destination locations</CardDescription>
                </CardHeader>
                <CardContent className="relative">
                  <LocationSelector
                    fromState={fromState}
                    toState={toState}
                    fromLocation={fromLocation}
                    toLocation={toLocation}
                    onFromStateChange={setFromState}
                    onToStateChange={setToState}
                    onFromLocationChange={setFromLocation}
                    onToLocationChange={setToLocation}
                  />
                </CardContent>
              </Card>

              {/* Date & Time Selection */}
              <Card className="relative overflow-hidden">
                <BrandPattern variant="subtle" />
                <CardHeader className="relative">
                  <CardTitle>Step 3: Date & Time</CardTitle>
                  <CardDescription>Choose your travel dates and passenger count</CardDescription>
                </CardHeader>
                <CardContent className="relative">
                  <DateTimeSelector
                    journeyDate={journeyDate}
                    journeyTime={journeyTime}
                    returnDate={returnDate}
                    returnTime={returnTime}
                    isRoundTrip={isRoundTrip}
                    passengerCount={passengerCount}
                    onJourneyDateChange={setJourneyDate}
                    onJourneyTimeChange={setJourneyTime}
                    onReturnDateChange={setReturnDate}
                    onReturnTimeChange={setReturnTime}
                    onRoundTripChange={setIsRoundTrip}
                    onPassengerCountChange={setPassengerCount}
                  />
                </CardContent>
              </Card>

              {/* Additional Details */}
              <Card className="relative overflow-hidden">
                <BrandPattern variant="subtle" />
                <CardHeader className="relative">
                  <CardTitle>Step 4: Additional Details</CardTitle>
                  <CardDescription>Provide contact information and special requirements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 relative">
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      placeholder="+91-9876543210"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialRequirements">Special Requirements (Optional)</Label>
                    <Textarea
                      id="specialRequirements"
                      placeholder="Any special requirements or notes for your journey..."
                      value={specialRequirements}
                      onChange={(e) => setSpecialRequirements(e.target.value)}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button type="submit" size="lg" className="flex-1" disabled={bookingLoading || !selectedVehicle}>
                  {bookingLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting Booking...
                    </>
                  ) : (
                    "Submit Booking"
                  )}
                </Button>
              </div>

              {/* Messages */}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="border-green-200 bg-green-50">
                  <AlertDescription className="text-green-800">{success}</AlertDescription>
                </Alert>
              )}
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <BookingSummary
                vehicle={selectedVehicle}
                fromLocation={fromLocation}
                toLocation={toLocation}
                journeyDate={journeyDate}
                journeyTime={journeyTime}
                returnDate={returnDate}
                returnTime={returnTime}
                passengerCount={passengerCount}
                estimatedDistance={estimatedDistance}
                totalAmount={calculateTotalAmount()}
                isRoundTrip={isRoundTrip}
              />
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
