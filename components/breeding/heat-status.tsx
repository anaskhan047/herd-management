"use client"

import useSWR from "swr"
import { Badge } from "@/components/ui/badge"

type Item = { id: string; inHeat: boolean; daysSince: number }

const seed: Item[] = [
  { id: "C-1002", inHeat: true, daysSince: 0 },
  { id: "C-1015", inHeat: false, daysSince: 12 },
  { id: "C-1020", inHeat: false, daysSince: 5 },
]

export default function HeatStatus() {
  const { data } = useSWR<Item[]>("breeding:heat", { fallbackData: seed })
  return (
    <ul className="grid gap-2">
      {(data || []).map((a) => (
        <li key={a.id} className="flex items-center justify-between border rounded-md p-2">
          <div className="font-medium">{a.id}</div>
          {a.inHeat ? (
            <Badge className="bg-rose-200 text-rose-900">In Heat</Badge>
          ) : (
            <Badge variant="outline">{a.daysSince} days since heat</Badge>
          )}
        </li>
      ))}
    </ul>
  )
}
