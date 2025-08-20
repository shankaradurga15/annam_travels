"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Car, Bus, Users, IndianRupee } from "lucide-react"

interface Vehicle {
  id: string
  vehicle_type: string
  vehicle_name: string
  seating_capacity: number
  price_per_km: number
  base_price: number
  features: string[]
  image_url?: string
}

interface VehicleSelectorProps {
  vehicles: Vehicle[]
  selectedVehicle: Vehicle | null
  onSelectVehicle: (vehicle: Vehicle) => void
}

export function VehicleSelector({ vehicles, selectedVehicle, onSelectVehicle }: VehicleSelectorProps) {
  const getVehicleIcon = (type: string) => {
    switch (type) {
      case "car":
        return <Car className="w-6 h-6" />
      case "van":
        return <Car className="w-6 h-6" />
      case "bus":
        return <Bus className="w-6 h-6" />
      default:
        return <Car className="w-6 h-6" />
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

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Select Your Vehicle</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle) => (
          <Card
            key={vehicle.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedVehicle?.id === vehicle.id ? "ring-2 ring-primary border-primary" : ""
            }`}
            onClick={() => onSelectVehicle(vehicle)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getVehicleIcon(vehicle.vehicle_type)}
                  <Badge className={getVehicleTypeColor(vehicle.vehicle_type)} variant="secondary">
                    {vehicle.vehicle_type.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="w-4 h-4 mr-1" />
                  {vehicle.seating_capacity}
                </div>
              </div>
              <CardTitle className="text-lg">{vehicle.vehicle_name}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Base Price</span>
                  <div className="flex items-center font-semibold">
                    <IndianRupee className="w-4 h-4" />
                    {vehicle.base_price}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Per KM</span>
                  <div className="flex items-center font-semibold">
                    <IndianRupee className="w-4 h-4" />
                    {vehicle.price_per_km}
                  </div>
                </div>
                {vehicle.features && vehicle.features.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {vehicle.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {vehicle.features.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{vehicle.features.length - 3} more
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
