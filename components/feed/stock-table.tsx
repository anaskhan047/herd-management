"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

export function StockTable({
  rows,
  actions,
}: {
  rows: { id: string; item: string; qty: number; unit?: string; daysLeft: number }[]
  actions?: ReactNode
}) {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-pretty">Stock</CardTitle>
        <div className="flex gap-2">
          {actions}
          <Button variant="outline" size="sm">
            Adjust
          </Button>
          <Button size="sm">Add Stock</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 text-xs font-medium pb-2 border-b">
          <div>Item</div>
          <div className="text-right">Quantity</div>
          <div className="text-right">Unit</div>
          <div className="text-right">Days Left</div>
        </div>
        <div className="divide-y">
          {rows.map((r) => (
            <div key={r.id} className="grid grid-cols-4 text-sm py-2">
              <div>{r.item}</div>
              <div className="text-right">{r.qty.toFixed(0)}</div>
              <div className="text-right">{r.unit || "kg"}</div>
              <div className={cn("text-right", r.daysLeft <= 7 ? "text-yellow-700 font-medium" : "text-foreground")}>
                {r.daysLeft}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
