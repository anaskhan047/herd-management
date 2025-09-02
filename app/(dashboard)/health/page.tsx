import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import HealthIssues from "@/components/health/health-issues"
import VetVisits from "@/components/health/vet-visits"
import { AddHealthIssueDialog } from "@/components/health/add-health-issue-dialog"
import { ScheduleVetDialog } from "@/components/health/schedule-vet-dialog"

const vaccinations = [
  { id: "A-203", vaccine: "FMD", date: "Fri" },
  { id: "D-221", vaccine: "Brucellosis", date: "Mon" },
  { id: "B-117", vaccine: "HS", date: "Tue" },
]

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl md:text-2xl font-semibold">Health</h1>

      <div className="flex items-center gap-2">
        <AddHealthIssueDialog />
        <ScheduleVetDialog />
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Vaccinations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {vaccinations.map((v) => (
                <div key={`${v.id}-${v.vaccine}`} className="flex items-center justify-between text-sm">
                  <span>
                    {v.id} — {v.vaccine}
                  </span>
                  <span className="text-muted-foreground">{v.date}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="recent" className="pt-4">
          <p className="text-sm text-muted-foreground">No recent treatments recorded.</p>
        </TabsContent>
      </Tabs>

      {/* Health Issues Tracker */}
      <section className="space-y-2">
        <h2 className="text-base font-semibold">Health Issues</h2>
        <HealthIssues />
      </section>

      {/* Vet Visits Scheduler */}
      <section className="space-y-2">
        <h2 className="text-base font-semibold">Vet Visits</h2>
        <VetVisits />
      </section>
    </div>
  )
}
