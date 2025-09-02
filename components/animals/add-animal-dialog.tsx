"use client"

import * as React from "react"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import useSWR from "swr"

type Props = { children: React.ReactNode }

export default function AddAnimalDialog({ children }: Props) {
  const { data: animals, mutate } = useSWR("animals", {
    fallbackData: [],
  })

  const [open, setOpen] = React.useState(false)
  const [form, setForm] = React.useState({ id: "", name: "", breed: "", milk: "", status: "Healthy" })

  function handleAdd() {
    if (!form.id || !form.name) return
    mutate(
      [
        ...(animals as any[]),
        {
          id: form.id,
          name: form.name,
          breed: form.breed || "Unknown",
          milkPerDay: Number(form.milk || 0),
          vaccinationDue: true,
          heat: false,
          pregnant: false,
        },
      ],
      { revalidate: false },
    )
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Animal</DialogTitle>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="id">Tag / ID</Label>
            <Input
              id="id"
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              placeholder="C-1024"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Rose"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="breed">Breed</Label>
            <Input
              id="breed"
              value={form.breed}
              onChange={(e) => setForm({ ...form, breed: e.target.value })}
              placeholder="Holstein Friesian"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="milk">Milk (L/day)</Label>
            <Input
              id="milk"
              type="number"
              min={0}
              value={form.milk}
              onChange={(e) => setForm({ ...form, milk: e.target.value })}
              placeholder="0"
            />
          </div>
          <div className="grid gap-1.5">
            <Label>Health Status</Label>
            <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Healthy">Healthy</SelectItem>
                <SelectItem value="Observation">Observation</SelectItem>
                <SelectItem value="Treatment">Treatment</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button className="bg-[var(--color-primary)] hover:bg-[var(--color-accent)]" onClick={handleAdd}>
            Add
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
