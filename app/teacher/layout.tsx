"use client"

import React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { GraduationCap, LayoutDashboard, Video, DollarSign, BarChart3, Settings, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { useUser } from "@/contexts/user-context"

const navItems = [
  { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
  { href: "/teacher/sessions", label: "Sessions", icon: Video },
  { href: "/teacher/earnings", label: "Earnings", icon: DollarSign },
  { href: "/teacher/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/teacher/settings", label: "Settings", icon: Settings },
]

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isLoading } = useUser()

  // Skip auth check for login page
  const isLoginPage = pathname === "/teacher/login"

  // Redirect to login if not authenticated (except on login page)
  React.useEffect(() => {
    if (!isLoading && !user && !isLoginPage) {
      router.push("/teacher/login")
    }
  }, [user, isLoading, isLoginPage, router])

  // Show nothing while checking auth (except on login page)
  if (!isLoginPage && (isLoading || !user)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100/50 flex items-center justify-center">
        <div className="animate-pulse text-orange-600">Loading...</div>
      </div>
    )
  }

  // Render only children for login page (no header/nav)
  if (isLoginPage) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-primary/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_var(--tw-gradient-stops))] from-orange-200/30 via-transparent to-transparent pointer-events-none" />
      
      {/* Header */}
      <header className="relative glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="p-2 rounded-xl glass-card">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Murph</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 font-medium">
              Teacher
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== "/teacher" && pathname.startsWith(item.href))
              const isExactMatch = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    (item.href === "/teacher" ? isExactMatch : isActive)
                      ? "bg-orange-100 text-orange-600"
                      : "text-gray-500 hover:text-gray-700 hover:bg-orange-50"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* User Info */}
          {user && (
            <Link href="/teacher/settings" className="hidden md:flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-orange-50 transition-all">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                <User className="w-4 h-4 text-orange-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">{user.firstName || user.email.split("@")[0]}</span>
            </Link>
          )}
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass z-50">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || (item.href !== "/teacher" && pathname.startsWith(item.href))
            const isExactMatch = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-all",
                  (item.href === "/teacher" ? isExactMatch : isActive)
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative pb-20 md:pb-0">
        {children}
      </main>
    </div>
  )
}
