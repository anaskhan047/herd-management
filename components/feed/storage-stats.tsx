"use client"

import useSWR from "swr"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type Item = { name: string; unit: string; stock: number; dailyUse: number; capacity: number }

const seed: Item[] = [
  { name: "Silage", unit: "kg", stock: 1200, dailyUse: 80, capacity: 2000 },
  { name: "Hay", unit: "bales", stock: 45, dailyUse: 3, capacity: 80 },
  { name: "Grain", unit: "kg", stock: 600, dailyUse: 40, capacity: 1200 },
]

export default function StorageStats() {
  const { data } = useSWR<Item[]>("feed:storage", { fallbackData: seed })
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {(data || []).map((i) => {
        const daysLeft = i.dailyUse > 0 ? Math.floor(i.stock / i.dailyUse) : "∞"
        const pct = Math.min(100, Math.round((i.stock / i.capacity) * 100))
        return (
          <Card key={i.name}>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div className="font-medium">{i.name}</div>
                <div className="text-sm text-muted-foreground">
                  {i.stock} {i.unit}
                </div>
              </div>
              <Progress value={pct} className="mt-2" />
              <div className="mt-2 text-sm">
                Daily use:{" "}
                <span className="font-medium">
                  {i.dailyUse} {i.unit}
                </span>
              </div>
              <div className="mt-1 text-sm">
                Days remaining: <span className="font-medium">{daysLeft}</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </section>
  )
}
