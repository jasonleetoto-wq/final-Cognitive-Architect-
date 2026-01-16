"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Compass, BookOpen, TrendingUp, Zap } from "lucide-react"

const navItems = [
  { href: "/", icon: Compass, label: "探索" },
  { href: "/learn", icon: BookOpen, label: "学习" },
  { href: "/growth", icon: TrendingUp, label: "成长" },
  { href: "/challenge", icon: Zap, label: "挑战" },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#374151] bg-[#111827]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-2 transition-all duration-200",
                isActive ? "text-[#8B5CF6]" : "text-gray-400 hover:text-gray-200",
              )}
            >
              <item.icon className={cn("h-5 w-5 transition-transform duration-200", isActive && "scale-110")} />
              <span className="text-xs font-medium">{item.label}</span>
              {isActive && <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[#8B5CF6]" />}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
