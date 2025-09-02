"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { LayoutDashboard, ClipboardList, HeartPulse, ThermometerSun, Wheat, FileBarChart, Settings } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const items = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/animals", label: "Animal Registry", icon: ClipboardList },
  { href: "/health", label: "Health", icon: HeartPulse },
  { href: "/breeding", label: "Breeding", icon: ThermometerSun },
  { href: "/feed", label: "Feed", icon: Wheat },
  { href: "/reports", label: "Reports", icon: FileBarChart },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()

  // Close on route change (mobile)
  useEffect(() => {
    onClose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <>
      {/* Overlay for mobile */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 bg-black/30 md:hidden transition-opacity",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!open}
      />
      <aside
        className={cn(
          "fixed md:static z-40 h-dvh md:h-auto w-64 shrink-0 bg-sidebar text-sidebar-foreground flex flex-col",
          "transition-transform md:transition-none",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
        aria-label="Sidebar navigation"
      >
        <nav className="flex-1 p-3">
          <ul className="flex flex-col gap-1">
            {items.map(({ href, label, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href)
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sidebar-ring",
                      active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "hover:bg-sidebar-accent",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    <span className="text-sm font-medium">{label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="p-3 border-t border-sidebar-border text-xs opacity-80">
          {"\u00A9"} {new Date().getFullYear()} Herd Manager
        </div>
      </aside>
    </>
  )
}
