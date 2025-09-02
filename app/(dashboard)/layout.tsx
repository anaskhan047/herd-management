// Uses shadcn/ui components assumed present in components/ui/*.
import Link from "next/link"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/animals", label: "Animals" },
  { href: "/health", label: "Health" },
  { href: "/breeding", label: "Breeding" },
  { href: "/feed", label: "Feed" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" }, // added
]

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh grid grid-cols-1 md:grid-cols-[240px_1fr] bg-background text-foreground">
      <aside className="hidden md:flex flex-col border-r p-4 gap-4 bg-sidebar text-sidebar-foreground">
        <Link href="/dashboard" className="font-semibold text-lg">
          Herd Manager
        </Link>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto">
          <Separator className="my-3" />
          <p className="text-xs text-muted-foreground">v0 preview</p>
        </div>
      </aside>

      <div className="flex flex-col">
        <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex items-center justify-between px-4 h-14">
            <div className="md:hidden">
              {/* In a real app this toggles sidebar; kept simple in preview */}
              <span className="text-sm font-medium">Herd Manager</span>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" asChild>
                <Link href="/reports">Export</Link>
              </Button>
              <Button size="sm">Add</Button>
            </div>
          </div>
        </header>

        <main className="p-4">{children}</main>
      </div>
    </div>
  )
}
