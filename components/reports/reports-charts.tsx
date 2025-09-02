"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, BarChart, Bar, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const milkData = [
  { day: "Mon", milk: 210 },
  { day: "Tue", milk: 220 },
  { day: "Wed", milk: 230 },
  { day: "Thu", milk: 225 },
  { day: "Fri", milk: 235 },
  { day: "Sat", milk: 240 },
  { day: "Sun", milk: 238 },
]

const vaccData = [
  { month: "Jan", done: 18, due: 6 },
  { month: "Feb", done: 22, due: 4 },
  { month: "Mar", done: 25, due: 3 },
  { month: "Apr", done: 21, due: 5 },
]

export default function ReportsCharts() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Milk Production (L)</CardTitle>
        </CardHeader>
        <CardContent className="h-64">
          <ChartContainer className="h-full" config={{ milk: { label: "Milk (L)", color: "hsl(var(--chart-1))" } }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={milkData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent labelKey="dataKey" nameKey="dataKey" />} />
                <Line type="monotone" dataKey="milk" stroke="var(--color-milk)" strokeWidth={2} dot={false} />
                <ChartLegend content={<ChartLegendContent nameKey="dataKey" />} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Vaccination Coverage</CardTitle>
        </CardHeader>
        <CardContent className="h-64">
          <ChartContainer
            className="h-full"
            config={{
              done: { label: "Done", color: "hsl(var(--chart-1))" },
              due: { label: "Due", color: "hsl(var(--chart-2))" },
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={vaccData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent labelKey="dataKey" nameKey="dataKey" />} />
                <Bar dataKey="done" fill="var(--color-done)" />
                <Bar dataKey="due" fill="var(--color-due)" />
                <ChartLegend content={<ChartLegendContent nameKey="dataKey" />} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
