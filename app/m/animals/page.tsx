"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const animals = [
  { id: "HM-2024-0123", species: "Cow", breed: "Holstein", age: "3y 2m", status: "Treatment" },
  { id: "HM-2023-0901", species: "Buffalo", breed: "Murrah", age: "2y 9m", status: "Heat" },
  { id: "HM-2022-0210", species: "Cow", breed: "Jersey", age: "4y 1m", status: "Healthy" },
]

export default function MobileAnimalsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Animals</h1>
        <Button size="sm">Register</Button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {animals.map((a) => (
          <Link key={a.id} href={`/m/animals/${a.id}`}>
            <Card className="hover:bg-secondary transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{a.id}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <div className="text-muted-foreground">
                  {a.species} • {a.breed} • {a.age}
                </div>
                <div className="mt-2">
                  {a.status === "Healthy" ? (
                    <Badge className="bg-primary text-primary-foreground">Healthy</Badge>
                  ) : a.status === "Heat" ? (
                    <Badge className="bg-accent text-accent-foreground">Heat</Badge>
                  ) : (
                    <Badge variant="outline">Treatment</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
