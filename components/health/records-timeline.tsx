"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type RecordType = "vaccination" | "treatment" | "visit"
type Status = "done" | "scheduled"

export function RecordsTimeline({
  records,
}: {
  records: { id: string; date: string; type: RecordType; title: string; notes?: string; status: Status }[]
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty">Medical Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative border-l border-border ml-3 space-y-6">
          {records.map((r, idx) => (
            <li key={r.id} className="ml-4">
              <span
                className={cn(
                  "absolute -left-1.5 flex h-3 w-3 items-center justify-center rounded-full ring-2 ring-background",
                  dotColor(r.type),
                )}
                aria-hidden
              />
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <p className="text-sm font-medium">{r.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(r.date)} • {labelFor(r.type)}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">{r.status === "done" ? "Completed" : "Scheduled"}</span>
              </div>
              {r.notes ? <p className="mt-1 text-sm text-muted-foreground">{r.notes}</p> : null}
              {idx < records.length - 1 ? <div className="mt-4" /> : null}
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

function dotColor(t: RecordType) {
  if (t === "vaccination") return "bg-primary"
  if (t === "treatment") return "bg-accent"
  return "bg-muted-foreground"
}

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleDateString()
  } catch {
    return d
  }
}

function labelFor(t: RecordType) {
  if (t === "vaccination") return "Vaccination"
  if (t === "treatment") return "Treatment"
  return "Medical Visit"
}
