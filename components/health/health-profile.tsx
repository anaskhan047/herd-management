"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Plus } from "lucide-react"

type Status = "healthy" | "treatment" | "critical"

export function HealthProfile({
  animal,
}: {
  animal: { id: string; species: string; breed: string; ageMonths: number; status: Status }
}) {
  const { toast } = useToast()
  const [open, setOpen] = useState(false)

  const statusBadge = (s: Status) => {
    if (s === "healthy") return <Badge className="bg-primary text-primary-foreground">Healthy</Badge>
    if (s === "treatment") return <Badge className="bg-accent text-accent-foreground">Treatment</Badge>
    // Critical uses neutral outline to stay within the 5-color palette
    return (
      <Badge variant="outline" className="border-border text-foreground">
        Critical
      </Badge>
    )
  }

  function handleAddRecord(formData: FormData) {
    // Mock submit
    console.log("[v0] Add record", Object.fromEntries(formData))
    toast({ title: "Record added", description: "A new health record has been added." })
    setOpen(false)
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2">
        <CardTitle className="text-pretty">Animal Health Profile</CardTitle>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">ID:</span>
            <code className="rounded bg-muted px-2 py-0.5">{animal.id}</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Breed:</span>
            <span>{animal.breed}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Age:</span>
            <span>{animal.ageMonths} months</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Status:</span>
            {statusBadge(animal.status)}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          View the medical history, vaccinations, and treatments for this animal.
        </p>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Record
            </Button>
          </DialogTrigger>
          <DialogContent aria-describedby={undefined}>
            <DialogHeader>
              <DialogTitle>Add Health Record</DialogTitle>
            </DialogHeader>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                const fd = new FormData(e.currentTarget)
                handleAddRecord(fd)
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Date</label>
                  <Input name="date" type="date" required />
                </div>
                <div>
                  <label className="text-sm font-medium">Type</label>
                  <Select name="type">
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vaccination">Vaccination</SelectItem>
                      <SelectItem value="treatment">Treatment</SelectItem>
                      <SelectItem value="visit">Medical Visit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input name="title" placeholder="e.g., FMD Vaccine" required />
              </div>
              <div>
                <label className="text-sm font-medium">Notes</label>
                <Textarea name="notes" placeholder="Details, dose, observations..." className="min-h-24" />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save Record</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
