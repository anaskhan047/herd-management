"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

type Tone = "primary" | "accent" | "neutral"

export function KPIGrid({
  items,
}: {
  items: { label: string; value: string; icon: LucideIcon; tone?: Tone }[]
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {items.map((item) => (
        <KpiCard key={item.label} {...item} />
      ))}
    </div>
  )
}

function KpiCard({
  label,
  value,
  icon: Icon,
  tone = "neutral",
}: {
  label: string
  value: string
  icon: LucideIcon
  tone?: Tone
}) {
  const toneClasses =
    tone === "primary"
      ? "bg-primary/20 text-foreground" // a bit stronger than /10
      : tone === "accent"
        ? "bg-accent/30 text-foreground" // more visible accent
        : "bg-secondary text-foreground" // use secondary token for neutral

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-pretty">{label}</CardTitle>
        <div className={cn("rounded-md p-2", toneClasses)} aria-hidden>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}
