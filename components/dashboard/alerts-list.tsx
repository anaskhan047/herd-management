"use client"

import { HeartPulse, Wheat, ThermometerSun } from "lucide-react"

type AlertType = "health" | "feed" | "breeding"

const ICONS: Record<AlertType, any> = {
  health: HeartPulse,
  feed: Wheat,
  breeding: ThermometerSun,
}

export function AlertsList({
  alerts,
}: {
  alerts: { id: string; title: string; detail: string; type: AlertType }[]
}) {
  return (
    <ul className="space-y-3">
      {alerts.map((a) => {
        const Icon = ICONS[a.type]
        return (
          <li
            key={a.id}
            className="flex items-center gap-3 rounded-md border border-border p-3 hover:bg-secondary transition-colors"
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent/20 text-foreground"
              aria-hidden
            >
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
  )
}
