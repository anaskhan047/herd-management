"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import HeatStatus from "@/components/breeding/heat-status"
import PregnancyReport from "@/components/breeding/pregnancy-report"

const events = [
  { time: "09:00", type: "AI", id: "B-117" },
  { time: "14:00", type: "Pregnancy Check", id: "A-096" },
]

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl md:text-2xl font-semibold">Breeding</h1>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Select defaultValue="today">
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <ul className="text-sm space-y-2">
              {events.map((e, i) => (
                <li key={i} className="flex items-center justify-between">
                  <span>
                    {e.time} — {e.type}
                  </span>
                  <span className="text-muted-foreground">{e.id}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alerts</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <p>Heat detected: #B-117 (3:10 PM).</p>
            <p>Calving window starts soon: #A-203 (5 days).</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="space-y-2">
          <h2 className="text-base font-semibold">Heat Status</h2>
          <HeatStatus />
        </section>
        <section className="space-y-2">
          <h2 className="text-base font-semibold">Pregnancy Report</h2>
          <PregnancyReport />
        </section>
      </div>
    </div>
  )
}
