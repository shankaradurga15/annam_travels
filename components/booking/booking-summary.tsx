"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { IndianRupee, MapPin, Calendar, Clock, Users } from "lucide-react"

interface BookingSummaryProps {
  vehicle: any
  fromLocation: string
  toLocation: string
  journeyDate: string
  journeyTime: string
  returnDate?: string
  returnTime?: string
  passengerCount: number
  estimatedDistance: number
  totalAmount: number
  isRoundTrip: boolean
}

export function BookingSummary({
  vehicle,
  fromLocation,
  toLocation,
  journeyDate,
  journeyTime,
  returnDate,
  returnTime,
  passengerCount,
  estimatedDistance,
  totalAmount,
  isRoundTrip,
}: BookingSummaryProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IndianRupee className="w-5 h-5" />
          Booking Summary
        </CardTitle>
        <CardDescription>Review your booking details</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Vehicle Details */}
        {vehicle && (
          <div className="space-y-2">
            <h4 className="font-medium">Vehicle</h4>
            <div className="flex items-center justify-between">
              <span className="text-sm">{vehicle.vehicle_name}</span>
              <Badge variant="secondary">{vehicle.vehicle_type.toUpperCase()}</Badge>
            </div>
          </div>
        )}

        <Separator />

        {/* Journey Details */}
        <div className="space-y-3">
          <h4 className="font-medium">Journey Details</h4>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>
                {fromLocation} → {toLocation}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span>{journeyDate ? formatDate(journeyDate) : "Select date"}</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span>{journeyTime ? formatTime(journeyTime) : "Select time"}</span>
            </div>

            {isRoundTrip && returnDate && returnTime && (
              <>
                <div className="text-xs text-muted-foreground mt-2 mb-1">Return Journey</div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{formatDate(returnDate)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>{formatTime(returnTime)}</span>
                </div>
              </>
            )}

            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span>
                {passengerCount} passenger{passengerCount > 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>
      <Separator />

        {/* Pricing Breakdown */}
        <div className="space-y-3">
          <h4 className="font-medium">Pricing</h4>

          {vehicle && (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Base Price</span>
                <span>₹{vehicle.base_price}</span>
              </div>

              {estimatedDistance > 0 && (
                <div className="flex justify-between">
                  <span>Distance ({estimatedDistance} km)</span>
                  <span>₹{(estimatedDistance * vehicle.price_per_km).toFixed(2)}</span>
                </div>
              )}

              {isRoundTrip && (
                <div className="flex justify-between">
                  <span>Round Trip Multiplier</span>
                  <span>×2</span>
                </div>
              )}
            </div>
          )}

          <Separator />

          <div className="flex justify-between font-semibold">
            <span>Total Amount</span>
            <span className="flex items-center">
              <IndianRupee className="w-4 h-4" />
              {totalAmount.toFixed(2)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
