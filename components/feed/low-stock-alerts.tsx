"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TriangleAlert } from "lucide-react"

export function LowStockAlerts({
  items,
  thresholdDays = 7,
}: {
  items: { id: string; item: string; qty: number; unit: string; daysLeft: number }[]
  thresholdDays?: number
}) {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-pretty">Low-stock Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">All stocks are above {thresholdDays} days.</p>
        ) : (
          <ul className="space-y-3">
            {items.map((s) => (
              <li key={s.id} className="flex items-center justify-between rounded-md border border-border p-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent/20">
                    <TriangleAlert className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">{s.item}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.qty.toFixed(1)} {s.unit} remaining • {s.daysLeft} days left
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Reorder
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
