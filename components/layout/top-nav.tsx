"use client"

import { Menu, Bell, Search, User, Leaf } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function TopNav({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="border-b border-border bg-card">
      <div className="flex items-center justify-between gap-3 px-4 md:px-6 h-14">
        <div className="flex items-center gap-2">
          <button
            onClick={onMenu}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-secondary"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" aria-hidden />
            <span className="font-semibold tracking-tight">Herd Manager</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 flex-1 max-w-xl mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search animals, IDs, health records..." aria-label="Global search" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Removed theme toggle button for light-only UI */}
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Profile">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
