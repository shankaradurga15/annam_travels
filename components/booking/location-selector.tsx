"use client"

import { useState, useEffect } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { supabase } from "@/lib/supabase"

interface State {
  id: string
  state_name: string
  state_code: string
}

interface LocationSelectorProps {
  fromState: string
  toState: string
  fromLocation: string
  toLocation: string
  onFromStateChange: (value: string) => void
  onToStateChange: (value: string) => void
  onFromLocationChange: (value: string) => void
  onToLocationChange: (value: string) => void
}

export function LocationSelector({
  fromState,
  toState,
  fromLocation,
  toLocation,
  onFromStateChange,
  onToStateChange,
  onFromLocationChange,
  onToLocationChange,
}: LocationSelectorProps) {
  const [states, setStates] = useState<State[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStates()
  }, [])

  const fetchStates = async () => {
    try {
      const { data, error } = await supabase.from("states").select("*").eq("is_active", true).order("state_name")

      if (error) throw error
      setStates(data || [])
    } catch (error) {
      console.error("Error fetching states:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Journey Details</h3>

      <div className="grid gap-6 md:grid-cols-2">
        {/* From Location */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fromState">From State</Label>
            <Select value={fromState} onValueChange={onFromStateChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select departure state" />
              </SelectTrigger>
              <SelectContent>
                {states.map((state) => (
                  <SelectItem key={state.id} value={state.id}>
                    {state.state_name} ({state.state_code})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="fromLocation">From Location</Label>
            <Input
              id="fromLocation"
              placeholder="Enter departure city/location"
              value={fromLocation}
              onChange={(e) => onFromLocationChange(e.target.value)}
            />
          </div>
        </div>

        {/* To Location */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="toState">To State</Label>
            <Select value={toState} onValueChange={onToStateChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select destination state" />
              </SelectTrigger>
              <SelectContent>
                {states.map((state) => (
                  <SelectItem key={state.id} value={state.id}>
                    {state.state_name} ({state.state_code})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="toLocation">To Location</Label>
            <Input
              id="toLocation"
              placeholder="Enter destination city/location"
              value={toLocation}
              onChange={(e) => onToLocationChange(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
