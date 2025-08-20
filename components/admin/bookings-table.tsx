"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { supabase } from "@/lib/supabase"
import { Eye, Phone } from "lucide-react"

interface Booking {
  id: string
  user_id: string
  vehicle_id: string
  from_location: string
  to_location: string
  journey_date: string
  journey_time: string
  passenger_count: number
  total_amount: number
  booking_status: string
  contact_phone: string
  created_at: string
  users: {
    full_name: string
    email: string
  }
  vehicles: {
    vehicle_name: string
    vehicle_type: string
  }
}

interface BookingsTableProps {
  bookings: Booking[]
  onStatusUpdate: (bookingId: string, newStatus: string) => void
}

export function BookingsTable({ bookings, onStatusUpdate }: BookingsTableProps) {
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    setUpdatingStatus(bookingId)
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ booking_status: newStatus, updated_at: new Date().toISOString() })
        .eq("id", bookingId)

      if (error) throw error

      onStatusUpdate(bookingId, newStatus)
    } catch (error) {
      console.error("Error updating booking status:", error)
    } finally {
      setUpdatingStatus(null)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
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
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Vehicle</TableHead>
            <TableHead>Route</TableHead>
            <TableHead>Journey</TableHead>
            <TableHead>Passengers</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow key={booking.id}>
              <TableCell>
                <div>
                  <div className="font-medium">{booking.users.full_name}</div>
                  <div className="text-sm text-muted-foreground">{booking.users.email}</div>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{booking.vehicles.vehicle_name}</div>
                  <div className="text-sm text-muted-foreground capitalize">{booking.vehicles.vehicle_type}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <div>{booking.from_location}</div>
                  <div className="text-muted-foreground">↓</div>
                  <div>{booking.to_location}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <div>{formatDate(booking.journey_date)}</div>
                  <div className="text-muted-foreground">{formatTime(booking.journey_time)}</div>
                </div>
              </TableCell>
              <TableCell>{booking.passenger_count}</TableCell>
              <TableCell>₹{booking.total_amount.toLocaleString()}</TableCell>
              <TableCell>
                <Select
                  value={booking.booking_status}
                  onValueChange={(value) => handleStatusChange(booking.id, value)}
                  disabled={updatingStatus === booking.id}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue>
                      <Badge className={getStatusColor(booking.booking_status)} variant="secondary">
                        {booking.booking_status}
                      </Badge>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`tel:${booking.contact_phone}`}>
                      <Phone className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
