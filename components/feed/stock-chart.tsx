"use client"

import { BarChart, Bar, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

type Point = { day: string; silage: number; hay: number; grain: number }

export function StockChart({ data }: { data: Point[] }) {
  return (
    <ChartContainer
      className="h-64"
      config={{
        silage: { label: "Silage", color: "hsl(var(--chart-1))" },
        hay: { label: "Hay", color: "hsl(var(--chart-2))" },
        grain: { label: "Grain", color: "hsl(var(--chart-3))" },
      }}
    >
      <BarChart data={data} stackOffset="sign" margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent labelKey="dataKey" nameKey="dataKey" />} />
        <Bar dataKey="silage" stackId="a" fill="var(--color-silage)" />
        <Bar dataKey="hay" stackId="a" fill="var(--color-hay)" />
        <Bar dataKey="grain" stackId="a" fill="var(--color-grain)" />
        <ChartLegend content={<ChartLegendContent nameKey="dataKey" />} />
      </BarChart>
    </ChartContainer>
  )
}
