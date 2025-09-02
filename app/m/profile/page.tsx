"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function MobileProfilePage() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-pretty">Profile</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">Signed in as farmer@example.com</CardContent>
      </Card>

      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          Preferences
        </Button>
        <Button size="sm">Sign Out</Button>
      </div>
    </div>
  )
}
