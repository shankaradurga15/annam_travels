"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

interface DateTimeSelectorProps {
  journeyDate: string
  journeyTime: string
  returnDate: string
  returnTime: string
  isRoundTrip: boolean
  passengerCount: number
  onJourneyDateChange: (value: string) => void
  onJourneyTimeChange: (value: string) => void
  onReturnDateChange: (value: string) => void
  onReturnTimeChange: (value: string) => void
  onRoundTripChange: (checked: boolean) => void
  onPassengerCountChange: (value: number) => void
}

export function DateTimeSelector({
  journeyDate,
  journeyTime,
  returnDate,
  returnTime,
  isRoundTrip,
  passengerCount,
  onJourneyDateChange,
  onJourneyTimeChange,
  onReturnDateChange,
  onReturnTimeChange,
  onRoundTripChange,
  onPassengerCountChange,
}: DateTimeSelectorProps) {
  const today = new Date().toISOString().split("T")[0]

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Date & Time</h3>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Journey Date & Time */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="journeyDate">Journey Date</Label>
            <Input
              id="journeyDate"
              type="date"
              min={today}
              value={journeyDate}
              onChange={(e) => onJourneyDateChange(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="journeyTime">Journey Time</Label>
            <Input
              id="journeyTime"
              type="time"
              value={journeyTime}
              onChange={(e) => onJourneyTimeChange(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Return Date & Time (if round trip) */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="roundTrip" checked={isRoundTrip} onCheckedChange={onRoundTripChange} />
            <Label htmlFor="roundTrip">Round Trip</Label>
          </div>

          {isRoundTrip && (
            <>
              <div className="space-y-2">
                <Label htmlFor="returnDate">Return Date</Label>
                <Input
                  id="returnDate"
                  type="date"
                  min={journeyDate || today}
                  value={returnDate}
                  onChange={(e) => onReturnDateChange(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="returnTime">Return Time</Label>
                <Input
                  id="returnTime"
                  type="time"
                  value={returnTime}
                  onChange={(e) => onReturnTimeChange(e.target.value)}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Passenger Count */}
      <div className="space-y-2">
        <Label htmlFor="passengerCount">Number of Passengers</Label>
        <Input
          id="passengerCount"
          type="number"
          min="1"
          max="50"
          value={passengerCount}
          onChange={(e) => onPassengerCountChange(Number.parseInt(e.target.value) || 1)}
          className="w-32"
        />
      </div>
    </div>
  )
}
