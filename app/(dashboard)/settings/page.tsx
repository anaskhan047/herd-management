"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  const [accent, setAccent] = useState<"emerald" | "leaf" | "olive">("emerald")
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable")

  useEffect(() => {
    // load saved prefs
    const a = (localStorage.getItem("accent") as any) || "emerald"
    const d = (localStorage.getItem("density") as any) || "comfortable"
    setAccent(a)
    setDensity(d)
    const root = document.documentElement
    root.setAttribute("data-accent", a)
    root.setAttribute("data-density", d)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("data-accent", accent)
    localStorage.setItem("accent", accent)
  }, [accent])

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("data-density", density)
    localStorage.setItem("density", density)
  }, [density])

  return (
    <main className="p-6">
      <div className="max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-pretty">Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <section className="space-y-3">
              <h2 className="text-base font-semibold">Appearance</h2>
              <p className="text-sm text-muted-foreground">Light-only theme. Choose accent color and density.</p>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Accent color</Label>
                  <RadioGroup
                    value={accent}
                    onValueChange={(v) => setAccent(v as any)}
                    className="grid grid-cols-3 gap-3"
                  >
                    <label className="flex items-center gap-2 rounded-md border p-3">
                      <RadioGroupItem id="emerald" value="emerald" />
                      <span>Emerald</span>
                    </label>
                    <label className="flex items-center gap-2 rounded-md border p-3">
                      <RadioGroupItem id="leaf" value="leaf" />
                      <span>Leaf</span>
                    </label>
                    <label className="flex items-center gap-2 rounded-md border p-3">
                      <RadioGroupItem id="olive" value="olive" />
                      <span>Olive</span>
                    </label>
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label>Density</Label>
                  <RadioGroup
                    value={density}
                    onValueChange={(v) => setDensity(v as any)}
                    className="grid grid-cols-2 gap-3"
                  >
                    <label className="flex items-center gap-2 rounded-md border p-3">
                      <RadioGroupItem id="comfortable" value="comfortable" />
                      <span>Comfortable</span>
                    </label>
                    <label className="flex items-center gap-2 rounded-md border p-3">
                      <RadioGroupItem id="compact" value="compact" />
                      <span>Compact</span>
                    </label>
                  </RadioGroup>
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    setAccent("emerald")
                    setDensity("comfortable")
                  }}
                >
                  Reset
                </Button>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
