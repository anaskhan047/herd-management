"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const milkYield = [
  { day: "Mon", liters: 820 },
  { day: "Tue", liters: 840 },
  { day: "Wed", liters: 815 },
  { day: "Thu", liters: 860 },
  { day: "Fri", liters: 880 },
  { day: "Sat", liters: 870 },
  { day: "Sun", liters: 890 },
]

const feedUsage = [
  { type: "Corn", used: 62 },
  { type: "Barley", used: 38 },
  { type: "Hay", used: 44 },
  { type: "Supplements", used: 12 },
]

const healthStatus = [
  { name: "Healthy", value: 76 },
  { name: "Treatment", value: 18 },
  { name: "Critical", value: 6 },
]

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))"]

export function ChartsPanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-pretty">Milk Yield (L) — Last 7 days</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            className="h-64"
            config={{
              liters: { label: "Milk (L)", color: "hsl(var(--chart-1))" },
            }}
          >
            <LineChart data={milkYield} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line type="monotone" dataKey="liters" stroke="var(--color-liters)" strokeWidth={2} dot={false} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-pretty">Feed Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            className="h-64"
            config={{
              used: { label: "Used (%)", color: "hsl(var(--chart-2))" },
            }}
          >
            <BarChart data={feedUsage}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="used" fill="var(--color-used)" />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-pretty">Health Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Note: using ChartContainer for consistent axis/tooltip styles, colors via COLORS list */}
          <ChartContainer
            className="h-72"
            config={{
              // Single series 'value' with a defined label and color.
              value: { label: "Animals", color: "hsl(var(--chart-3))" },
            }}
          >
            <PieChart>
              <Pie data={healthStatus} dataKey="value" nameKey="name" outerRadius={110} label>
                {healthStatus.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
