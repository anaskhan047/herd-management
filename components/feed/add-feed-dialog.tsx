"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type FeedType = "Silage" | "Hay" | "Grain"

export function AddFeedDialog({ onAdd }: { onAdd: (e: { type: FeedType; kg: number; date: string }) => void }) {
  const [type, setType] = useState<FeedType>("Hay")
  const [kg, setKg] = useState<number>(100)
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10))

  function handleSubmit() {
    if (!kg || kg <= 0) return
    onAdd({ type, kg, date })
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm">Add Feed (kg)</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Feed to Storage</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>Type</Label>
            <Select value={type} onValueChange={(v) => setType(v as FeedType)}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Hay">Hay</SelectItem>
                <SelectItem value="Silage">Silage</SelectItem>
                <SelectItem value="Grain">Grain</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Quantity (kg)</Label>
            <Input
              type="number"
              min={1}
              step={1}
              value={kg}
              onChange={(e) => setKg(Number.parseInt(e.target.value || "0", 10))}
            />
          </div>
          <div className="grid gap-2">
            <Label>Date</Label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setType("Hay")
                setKg(100)
                setDate(new Date().toISOString().slice(0, 10))
              }}
            >
              Reset
            </Button>
            <Button size="sm" onClick={handleSubmit}>
              Add
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
