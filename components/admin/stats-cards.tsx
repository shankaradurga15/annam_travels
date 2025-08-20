"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Car, Users, IndianRupee } from "lucide-react"

interface StatsCardsProps {
  stats: {
    totalBookings: number
    pendingBookings: number
    totalVehicles: number
    totalUsers: number
    totalRevenue: number
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      icon: BookOpen,
      description: `${stats.pendingBookings} pending`,
      color: "text-blue-600",
    },
    {
      title: "Active Vehicles",
      value: stats.totalVehicles,
      icon: Car,
      description: "Available for booking",
      color: "text-green-600",
    },
    {
      title: "Registered Users",
      value: stats.totalUsers,
      icon: Users,
      description: "Total customers",
      color: "text-purple-600",
    },
    {
      title: "Total Revenue",
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: IndianRupee,
      description: "All time earnings",
      color: "text-orange-600",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <Icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
