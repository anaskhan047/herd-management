"use client"

import { AlertsList } from "@/components/dashboard/alerts-list"

export default function MobileAlertsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Alerts</h1>
      <AlertsList
        alerts={[
          { id: "a1", title: "Vaccination due", detail: "Cow #A-102 in Barn 3", type: "health" },
          { id: "a2", title: "Feed shortage", detail: "Corn feed below 20%", type: "feed" },
          { id: "a3", title: "Heat detected", detail: "Buffalo #B-88 monitored", type: "breeding" },
        ]}
      />
    </div>
  )
}
