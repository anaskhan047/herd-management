// Uses shadcn Card primitives and (optionally) Recharts if available.
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

// Recharts imports (supported in Next.js). If ChartContainer exists, we can swap later.
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"

const herdKpis = [
  { label: "Total Animals", value: 128 },
  { label: "Milk Output (L/day)", value: 942 },
  { label: "Breeding Due", value: 6 },
  { label: "Health Alerts", value: 3 },
]

const milkData = [
  { day: "Mon", liters: 880 },
  { day: "Tue", liters: 910 },
  { day: "Wed", liters: 940 },
  { day: "Thu", liters: 960 },
  { day: "Fri", liters: 955 },
  { day: "Sat", liters: 970 },
  { day: "Sun", liters: 942 },
]

const feedStock = [
  { item: "Silage", daysLeft: 14 },
  { item: "Hay", daysLeft: 7 },
  { item: "Grain", daysLeft: 22 },
]

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-semibold text-balance">Farm Dashboard</h1>
        <Badge variant="secondary">Live</Badge>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {herdKpis.map((k) => (
          <Card key={k.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">{k.label}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-semibold">{k.value}</div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Milk Output (last 7 days)</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={milkData} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="liters" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Feed Stock (days left)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {feedStock.map((f) => (
              <div key={f.item} className="flex items-center justify-between">
                <span className="text-sm">{f.item}</span>
                <span
                  className={`text-sm font-medium ${
                    f.daysLeft <= 7 ? "text-yellow-600 dark:text-yellow-400" : "text-foreground"
                  }`}
                >
                  {f.daysLeft} days
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="pb-0">
          <CardTitle>Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="alerts" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
              <TabsTrigger value="breeding">Breeding</TabsTrigger>
              <TabsTrigger value="health">Health</TabsTrigger>
            </TabsList>
            <TabsContent value="alerts" className="pt-4">
              <ul className="text-sm space-y-2">
                <li>Low hay stock. Consider reordering.</li>
                <li>Vaccination due: #A-203 on Friday.</li>
                <li>Heat detected: #B-117 today 3:10 PM.</li>
              </ul>
            </TabsContent>
            <TabsContent value="breeding" className="pt-4">
              <ul className="text-sm space-y-2">
                <li>AI scheduled: #B-117 (tomorrow 9:00 AM).</li>
                <li>Pregnancy check: #A-096 (in 10 days).</li>
              </ul>
            </TabsContent>
            <TabsContent value="health" className="pt-4">
              <ul className="text-sm space-y-2">
                <li>Treatment follow-up: #C-044 hoof care due next week.</li>
                <li>De-worming cycle upcoming in 2 weeks.</li>
              </ul>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
