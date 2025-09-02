"use client"

import useSWR from "swr"
import { Badge } from "@/components/ui/badge"

type Item = { id: string; pregnant: boolean; due?: string }

const seed: Item[] = [
  { id: "C-1003", pregnant: true, due: "2026-02-14" },
  { id: "C-1008", pregnant: false },
]

export default function PregnancyReport() {
  const { data } = useSWR<Item[]>("breeding:preg", { fallbackData: seed })
  return (
    <ul className="grid gap-2">
      {(data || []).map((a) => (
        <li key={a.id} className="flex items-center justify-between border rounded-md p-2">
          <div className="font-medium">{a.id}</div>
          {a.pregnant ? (
            <Badge className="bg-[var(--color-primary)] text-white">Pregnant • Due {a.due}</Badge>
          ) : (
            <Badge variant="outline">Not Pregnant</Badge>
          )}
        </li>
      ))}
    </ul>
  )
}
