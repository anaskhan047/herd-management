"use client"

import useSWR from "swr"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Animal = {
  id: string
  name: string
  breed: string
  milkPerDay: number
  vaccinationDue: boolean
  heat: boolean
  pregnant: boolean
}

const seed: Animal[] = [
  {
    id: "C-1001",
    name: "Bella",
    breed: "Holstein",
    milkPerDay: 12.4,
    vaccinationDue: true,
    heat: false,
    pregnant: false,
  },
  {
    id: "C-1002",
    name: "Molly",
    breed: "Jersey",
    milkPerDay: 10.9,
    vaccinationDue: false,
    heat: true,
    pregnant: false,
  },
  { id: "C-1003", name: "Luna", breed: "HF", milkPerDay: 14.1, vaccinationDue: false, heat: false, pregnant: true },
]

export default function AnimalsTable() {
  const { data, mutate } = useSWR<Animal[]>("animals", { fallbackData: seed })

  function toggleVaccination(id: string) {
    mutate(
      (data || []).map((a) => (a.id === id ? { ...a, vaccinationDue: !a.vaccinationDue } : a)),
      { revalidate: false },
    )
  }

  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Breed</TableHead>
              <TableHead>Milk (L/day)</TableHead>
              <TableHead>Vaccination</TableHead>
              <TableHead>Heat</TableHead>
              <TableHead>Pregnant</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(data || []).map((a) => (
              <TableRow key={a.id}>
                <TableCell>{a.id}</TableCell>
                <TableCell>{a.name}</TableCell>
                <TableCell>{a.breed}</TableCell>
                <TableCell>{a.milkPerDay.toFixed(1)}</TableCell>
                <TableCell>
                  {a.vaccinationDue ? (
                    <Badge className="bg-amber-200 text-amber-900">Due</Badge>
                  ) : (
                    <Badge className="bg-[var(--color-mint)] text-[var(--color-fg)]">Done</Badge>
                  )}
                </TableCell>
                <TableCell>
                  {a.heat ? (
                    <Badge className="bg-sky-200 text-sky-900">In Heat</Badge>
                  ) : (
                    <Badge variant="outline">Normal</Badge>
                  )}
                </TableCell>
                <TableCell>
                  {a.pregnant ? (
                    <Badge className="bg-[var(--color-primary)] text-white">Yes</Badge>
                  ) : (
                    <Badge variant="outline">No</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="outline" onClick={() => toggleVaccination(a.id)}>
                    {a.vaccinationDue ? "Mark Done" : "Mark Due"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
