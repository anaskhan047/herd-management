"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

export function UpcomingVaccinations({
  items,
}: {
  items: { id: string; animalId: string; vaccine: string; dueDate: string; notify: boolean }[]
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty">Upcoming Vaccinations</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map((v) => (
            <li key={v.id} className="flex items-center justify-between rounded-md border border-border p-3">
              <div>
                <p className="text-sm font-medium">{v.vaccine}</p>
                <p className="text-xs text-muted-foreground">
                  {v.animalId} • Due {formatDate(v.dueDate)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Notify</span>
                <Switch defaultChecked={v.notify} aria-label={`Toggle notifications for ${v.vaccine}`} />
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleDateString()
  } catch {
    return d
  }
}
