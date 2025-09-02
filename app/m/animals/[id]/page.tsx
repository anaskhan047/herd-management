"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function MobileAnimalProfilePage() {
  const params = useParams<{ id: string }>()
  const id = params?.id ?? "Unknown"

  // Mock profile
  const animal = {
    id,
    species: "Cow",
    breed: "Holstein Friesian",
    ageMonths: 38,
    status: "treatment" as "healthy" | "treatment" | "critical",
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-pretty">Animal #{animal.id}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <div className="flex flex-wrap gap-3">
            <span className="text-muted-foreground">Breed:</span>
            <span>{animal.breed}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="text-muted-foreground">Age:</span>
            <span>{animal.ageMonths} months</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Status:</span>
            {animal.status === "healthy" ? (
              <Badge className="bg-primary text-primary-foreground">Healthy</Badge>
            ) : animal.status === "treatment" ? (
              <Badge className="bg-accent text-accent-foreground">Treatment</Badge>
            ) : (
              <Badge variant="outline">Critical</Badge>
            )}
          </div>

          <div className="pt-3 flex gap-2">
            <Button size="sm">Add Health Record</Button>
            <Button size="sm" variant="outline">
              Schedule AI
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-pretty">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          • 2025-09-03: Antibiotics (3-day course)
          <br />• 2025-08-28: Vet checkup — slight fever observed
        </CardContent>
      </Card>
    </div>
  )
}
