"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, ClipboardList, Bell, User, Leaf } from "lucide-react"

const tabs = [
  { href: "/m", label: "Home", icon: Home },
  { href: "/m/animals", label: "Animals", icon: ClipboardList },
  { href: "/m/alerts", label: "Alerts", icon: Bell },
  { href: "/m/profile", label: "Profile", icon: User },
]

export default function MobileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-card">
        <div className="flex items-center gap-2 px-4 h-12">
          <Leaf className="h-5 w-5 text-primary" aria-hidden />
          <span className="font-semibold tracking-tight">Herd Manager</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-24">{children}</main>

      <nav
        className="fixed bottom-0 left-0 right-0 z-20 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75"
        aria-label="Primary"
      >
        <ul className="grid grid-cols-4">
          {tabs.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex flex-col items-center justify-center py-2 text-xs",
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                  <span className="sr-only">{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
