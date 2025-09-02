"use client"

import React from "react"

import useSWR from "swr"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

type Visit = { id: string; animal: string; date: string; reason: string }

const seed: Visit[] = [
  { id: "V-1", animal: "C-1012", date: "2025-09-04", reason: "Vaccination" },
  { id: "V-2", animal: "C-1003", date: "2025-09-06", reason: "Pregnancy check" },
]

export default function VetVisits() {
  const { data, mutate } = useSWR<Visit[]>("health:vet", { fallbackData: seed })
  const [animal, setAnimal] = React.useState("")
  const [date, setDate] = React.useState("")
  const [reason, setReason] = React.useState("")

  function add() {
    if (!animal || !date || !reason) return
    mutate([...(data || []), { id: `V-${(data || []).length + 1}`, animal, date, reason }], { revalidate: false })
    setAnimal("")
    setDate("")
    setReason("")
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="grid gap-1.5">
          <Label htmlFor="animal">Animal ID</Label>
          <Input id="animal" value={animal} onChange={(e) => setAnimal(e.target.value)} placeholder="C-1001" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="reason">Reason</Label>
          <Input id="reason" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Vaccination" />
        </div>
      </div>
      <Button className="bg-[var(--color-primary)] hover:bg-[var(--color-accent)]" onClick={add}>
        Schedule
      </Button>

      <ul className="divide-y">
        {(data || []).map((v) => (
          <li key={v.id} className="py-3 flex items-center justify-between">
            <div>
              <div className="font-medium">
                {v.animal} <span className="text-sm font-normal text-muted-foreground">— {v.reason}</span>
              </div>
              <div className="mt-1">
                <Badge variant="outline">{v.date}</Badge>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
