"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { supabase } from "@/lib/supabase"
import { Edit, Car, Bus, Users, IndianRupee } from "lucide-react"

interface Vehicle {
  id: string
  vehicle_type: string
  vehicle_name: string
  vehicle_number: string
  seating_capacity: number
  price_per_km: number
  base_price: number
  features: string[]
  is_available: boolean
}

interface VehiclesTableProps {
  vehicles: Vehicle[]
  onAvailabilityUpdate: (vehicleId: string, isAvailable: boolean) => void
}

export function VehiclesTable({ vehicles, onAvailabilityUpdate }: VehiclesTableProps) {
  const [updatingAvailability, setUpdatingAvailability] = useState<string | null>(null)

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case "car":
        return <Car className="w-4 h-4" />
      case "van":
        return <Car className="w-4 h-4" />
      case "bus":
        return <Bus className="w-4 h-4" />
      default:
        return <Car className="w-4 h-4" />
    }
  }

  const getVehicleTypeColor = (type: string) => {
    switch (type) {
      case "car":
        return "bg-blue-100 text-blue-800"
      case "van":
        return "bg-green-100 text-green-800"
      case "bus":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleAvailabilityChange = async (vehicleId: string, isAvailable: boolean) => {
    setUpdatingAvailability(vehicleId)
    try {
      const { error } = await supabase
        .from("vehicles")
        .update({ is_available: isAvailable, updated_at: new Date().toISOString() })
        .eq("id", vehicleId)

      if (error) throw error

      onAvailabilityUpdate(vehicleId, isAvailable)
    } catch (error) {
      console.error("Error updating vehicle availability:", error)
    } finally {
      setUpdatingAvailability(null)
    }
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vehicle</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Vehicle Number</TableHead>
            <TableHead>Capacity</TableHead>
            <TableHead>Pricing</TableHead>
            <TableHead>Features</TableHead>
            <TableHead>Available</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.map((vehicle) => (
            <TableRow key={vehicle.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  {getVehicleIcon(vehicle.vehicle_type)}
                  <div className="font-medium">{vehicle.vehicle_name}</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge className={getVehicleTypeColor(vehicle.vehicle_type)} variant="secondary">
                  {vehicle.vehicle_type.toUpperCase()}
                </Badge>
              </TableCell>
              <TableCell className="font-mono text-sm">{vehicle.vehicle_number}</TableCell>
              <TableCell>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  {vehicle.seating_capacity}
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <div className="flex items-center gap-1">
                    <IndianRupee className="w-3 h-3" />
                    {vehicle.base_price} base
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <IndianRupee className="w-3 h-3" />
                    {vehicle.price_per_km}/km
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {vehicle.features?.slice(0, 2).map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {vehicle.features?.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{vehicle.features.length - 2}
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <Switch
                  checked={vehicle.is_available}
                  onCheckedChange={(checked) => handleAvailabilityChange(vehicle.id, checked)}
                  disabled={updatingAvailability === vehicle.id}
                />
              </TableCell>
              <TableCell>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
