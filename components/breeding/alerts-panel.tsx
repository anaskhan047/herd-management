"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ThermometerSun, Syringe, Timer } from "lucide-react"

type AlertType = "heat" | "ai" | "preg-check"
const ICONS: Record<AlertType, any> = { heat: ThermometerSun, ai: Syringe, "preg-check": Timer }

export function AlertsPanel({
  alerts,
}: {
  alerts: { id: string; type: AlertType; title: string; detail: string }[]
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty">Immediate Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {alerts.map((a) => {
            const Icon = ICONS[a.type]
            return (
              <li
                key={a.id}
                className="flex items-center gap-3 rounded-md border border-border p-3 hover:bg-secondary transition-colors"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent/20" aria-hidden>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{a.detail}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
