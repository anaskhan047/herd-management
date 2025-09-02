"use client"

import React from "react"

import useSWR from "swr"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Issue = { id: string; animal: string; summary: string; severity: "Low" | "Medium" | "High"; open: boolean }

const seed: Issue[] = [
  { id: "H-1", animal: "C-1003", summary: "Lameness (mild limp)", severity: "Medium", open: true },
  { id: "H-2", animal: "C-1010", summary: "Mastitis suspected", severity: "High", open: true },
]

export default function HealthIssues() {
  const { data, mutate } = useSWR<Issue[]>("health:issues", { fallbackData: seed })
  const [summary, setSummary] = React.useState("")
  const [animal, setAnimal] = React.useState("")

  function addIssue() {
    if (!summary || !animal) return
    mutate([...(data || []), { id: `H-${(data || []).length + 1}`, animal, summary, severity: "Low", open: true }], {
      revalidate: false,
    })
    setSummary("")
    setAnimal("")
  }
  function resolve(id: string) {
    mutate(
      (data || []).map((i) => (i.id === id ? { ...i, open: false } : i)),
      { revalidate: false },
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="grid gap-1.5">
          <Label htmlFor="animal">Animal ID</Label>
          <Input id="animal" value={animal} onChange={(e) => setAnimal(e.target.value)} placeholder="C-1001" />
        </div>
        <div className="sm:col-span-2 grid gap-1.5">
          <Label htmlFor="summary">Summary</Label>
          <Input
            id="summary"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Short description"
          />
        </div>
      </div>
      <Button className="bg-[var(--color-primary)] hover:bg-[var(--color-accent)]" onClick={addIssue}>
        Add Issue
      </Button>

      <ul className="divide-y">
        {(data || []).map((i) => (
          <li key={i.id} className="py-3 flex items-center justify-between">
            <div>
              <div className="font-medium">
                {i.animal} <span className="text-sm font-normal text-muted-foreground">— {i.summary}</span>
              </div>
              <div className="mt-1">
                {i.severity === "High" ? (
                  <Badge className="bg-red-200 text-red-900">High</Badge>
                ) : i.severity === "Medium" ? (
                  <Badge className="bg-amber-200 text-amber-900">Medium</Badge>
                ) : (
                  <Badge className="bg-[var(--color-mint)] text-[var(--color-fg)]">Low</Badge>
                )}
                {i.open ? (
                  <Badge variant="outline" className="ml-2">
                    Open
                  </Badge>
                ) : (
                  <Badge className="ml-2 bg-[var(--color-primary)] text-white">Resolved</Badge>
                )}
              </div>
            </div>
            {i.open && (
              <Button size="sm" variant="outline" onClick={() => resolve(i.id)}>
                Mark Resolved
              </Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
