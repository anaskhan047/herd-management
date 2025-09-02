"use client"

import { useMemo, useState } from "react"
import StorageStats from "@/components/feed/storage-stats"
import { StockTable } from "@/components/feed/stock-table"
import { StockChart } from "@/components/feed/stock-chart"
import { AddFeedDialog } from "@/components/feed/add-feed-dialog"

type Row = { id: string; item: "Silage" | "Hay" | "Grain"; qty: number; daysLeft: number }

const initialRows: Row[] = [
  { id: "silage", item: "Silage", qty: 4200, daysLeft: 14 }, // 4.2 t
  { id: "hay", item: "Hay", qty: 1100, daysLeft: 7 }, // 1.1 t
  { id: "grain", item: "Grain", qty: 2700, daysLeft: 22 }, // 2.7 t
]

export default function Page() {
  const [rows, setRows] = useState<Row[]>(initialRows)

  function handleAddFeed({ type, kg }: { type: Row["item"]; kg: number }) {
    setRows((prev) => prev.map((r) => (r.item === type ? { ...r, qty: r.qty + kg } : r)))
  }

  const chartData = useMemo(() => {
    // simple 7-day mock consumption to show stacked bars
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    return days.map((day, idx) => ({
      day,
      silage: 150 + (idx % 3) * 10,
      hay: 60 + (idx % 2) * 8,
      grain: 90 + (idx % 4) * 6,
    }))
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-xl md:text-2xl font-semibold">Feed & Nutrition</h1>

      <StorageStats />

      <StockTable
        rows={rows.map((r) => ({ ...r, unit: "kg" }))}
        actions={<AddFeedDialog onAdd={({ type, kg }) => handleAddFeed({ type, kg })} />}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <StockChart data={chartData} />
        {/* Placeholder for future chart like daily usage */}
        <StockChart data={chartData} />
      </div>
    </div>
  )
}
