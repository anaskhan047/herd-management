"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"

export function AIRecordForm() {
  const { toast } = useToast()
  const [schedulePregCheck, setSchedulePregCheck] = useState(true)

  function onSubmit(fd: FormData) {
    console.log("[v0] AI record submit", Object.fromEntries(fd))
    toast({ title: "AI record saved", description: "The insemination record has been saved." })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty">AI Record Entry</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            onSubmit(fd)
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Animal ID</label>
              <Input name="animalId" placeholder="e.g., HM-2024-0123" required />
            </div>
            <div>
              <label className="text-sm font-medium">Date</label>
              <Input name="date" type="date" required />
            </div>
            <div>
              <label className="text-sm font-medium">Time</label>
              <Input name="time" type="time" />
            </div>
            <div>
              <label className="text-sm font-medium">Technician</label>
              <Input name="technician" placeholder="Tech name" />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium">Semen/Bull</label>
              <Select name="bull">
                <SelectTrigger>
                  <SelectValue placeholder="Select or type in notes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bull-001">Bull 001 — HF Elite</SelectItem>
                  <SelectItem value="bull-002">Bull 002 — Jersey Prime</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium">Notes</label>
              <Textarea name="notes" placeholder="Heat signs, doses, handling..." className="min-h-24" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-md border border-border p-3">
            <div>
              <p className="text-sm font-medium">Schedule Pregnancy Check</p>
              <p className="text-xs text-muted-foreground">Creates a follow-up reminder for 21 days later.</p>
            </div>
            <Switch checked={schedulePregCheck} onCheckedChange={setSchedulePregCheck} />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit">Save AI Record</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
