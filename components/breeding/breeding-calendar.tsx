"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"

type EventType = "heat" | "ai" | "preg-check"
type CalendarEvent = { id: string; date: string; type: EventType; animalId: string }

export function BreedingCalendar({ events }: { events: CalendarEvent[] }) {
  const [selected, setSelected] = useState<Date | undefined>(new Date())
  const byDate = useMemo(() => groupByDate(events), [events])

  const dayEvents = selected ? (byDate[toIso(selected)] ?? []) : []

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty">Calendar</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <Calendar
            mode="single"
            selected={selected}
            onSelect={(d) => setSelected(d ?? undefined)}
            className="rounded-md border"
          />
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden /> Heat
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden /> AI
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-muted-foreground" aria-hidden /> Pregnancy Check
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium">{selected ? selected.toLocaleDateString() : "No date selected"}</h3>
          {dayEvents.length ? (
            <ul className="mt-3 space-y-3">
              {dayEvents.map((e) => (
                <li key={e.id} className="flex items-center justify-between rounded-md border border-border p-3">
                  <div>
                    <p className="text-sm font-medium">{labelFor(e.type)}</p>
                    <p className="text-xs text-muted-foreground">Animal {e.animalId}</p>
                  </div>
                  <Badge variant="outline">{shortLabel(e.type)}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">No events for this date.</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function groupByDate(events: CalendarEvent[]) {
  return events.reduce<Record<string, CalendarEvent[]>>((acc, e) => {
    const key = e.date
    acc[key] = acc[key] || []
    acc[key].push(e)
    return acc
  }, {})
}

function toIso(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
}

function labelFor(t: EventType) {
  if (t === "heat") return "Heat cycle"
  if (t === "ai") return "Artificial Insemination"
  return "Pregnancy Check"
}

function shortLabel(t: EventType) {
  if (t === "heat") return "HEAT"
  if (t === "ai") return "AI"
  return "PREG"
}
