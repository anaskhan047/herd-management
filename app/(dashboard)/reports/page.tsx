import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ReportsCharts from "@/components/reports/reports-charts"

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl md:text-2xl font-semibold">Reports</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Milk Output (CSV)</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Last 30 days</p>
            <Button size="sm" variant="outline">
              Export
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Health Records (PDF)</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Current month</p>
            <Button size="sm" variant="outline">
              Export
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Breeding Schedule (CSV)</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">This quarter</p>
            <Button size="sm" variant="outline">
              Export
            </Button>
          </CardContent>
        </Card>
      </div>

      <ReportsCharts />
    </div>
  )
}
