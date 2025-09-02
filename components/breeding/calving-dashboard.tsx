"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function CalvingDashboard({
  pairs,
}: {
  pairs: { motherId: string; calfId: string; dueDate: string; status: "born" | "due" }[]
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty">Calving Dashboard</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pairs.map((p) => (
            <div key={`${p.motherId}-${p.dueDate}`} className="rounded-md border border-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Mother</p>
                  <p className="text-sm">{p.motherId}</p>
                </div>
                <StatusBadge status={p.status} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Calf</p>
                  <p className="text-sm">{p.calfId}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Due / Birth Date</p>
                  <p className="text-sm">{formatDate(p.dueDate)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function StatusBadge({ status }: { status: "born" | "due" }) {
  if (status === "born") {
    return <Badge className="bg-primary text-primary-foreground">Born</Badge>
  }
  return <Badge className="bg-accent text-accent-foreground">Due</Badge>
}

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleDateString()
  } catch {
    return d
  }
}
