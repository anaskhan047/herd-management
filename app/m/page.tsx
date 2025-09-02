"use client"

import { LineChartIcon, HeartPulse, ThermometerSun, Wheat } from "lucide-react"
import { KPIGrid } from "@/components/dashboard/kpi-grid"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function MobileHomePage() {
  return (
    <div className="space-y-4">
      <KPIGrid
        items={[
          { label: "Total Animals", value: "1,248", icon: LineChartIcon, tone: "primary" },
          { label: "In Heat", value: "36", icon: ThermometerSun, tone: "accent" },
          { label: "Vaccinations", value: "14 due", icon: HeartPulse, tone: "neutral" },
          { label: "Feed Balance", value: "72%", icon: Wheat, tone: "neutral" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-pretty">Quick Tips</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Keep hay above 10 days of stock and schedule pregnancy checks 21 days after AI.
        </CardContent>
      </Card>
    </div>
  )
}
