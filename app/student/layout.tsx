"use client"

import React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { MessageSquare, History, Settings, User, Wallet } from "lucide-react"
import { cn } from "@/lib/utils"
import { useUser } from "@/contexts/user-context"
import { Logo } from "@/components/logo"
import { PageTransition } from "@/components/page-transition"
import { WalletBalance } from "@/components/student/wallet-balance"
import { Footer } from "@/components/footer"
import { DM_Sans } from "next/font/google"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["700"],
})

const navItems = [
  { href: "/student", label: "chat", icon: MessageSquare },
  { href: "/student/payments", label: "payments", icon: Wallet },
  { href: "/student/history", label: "history", icon: History },
  { href: "/student/settings", label: "settings", icon: Settings },
]

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout, isLoading } = useUser()

  // Skip auth check for login page
  const isLoginPage = pathname === "/student/login"

  // Redirect to login if not authenticated (except on login page)
  React.useEffect(() => {
    if (!isLoading && !user && !isLoginPage) {
      router.push("/student/login")
    }
  }, [user, isLoading, isLoginPage, router])

  // Show nothing while checking auth (except on login page)
  if (!isLoginPage && (isLoading || !user)) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <video
          src="/loading_3d.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-32 h-32 object-contain"
        />
      </div>
    )
  }

  // Render only children for login page (no header/nav)
  if (isLoginPage) {
    return <>{children}</>
  }

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault()
    const confirmLogout = window.confirm("caution: you are about to be logged out. any unsaved changes will require resubmission. proceed to logout?")
    if (confirmLogout) {
      const userName = user?.firstName || "user"
      // Remove immediate logout call to prevent layout redirect conflict
      router.push(`/goodbye?name=${encodeURIComponent(userName)}`)
    }
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      {/* Background handled globally by globals.css */}

      {/* Header */}
      <header className="relative sticky top-0 z-50 backdrop-blur-xl bg-white/40 border-b border-blue-500/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2 group outline-none"
          >
            <Logo size="md" showText={false} className="group-hover:scale-105 transition-transform" />
            <span className={`${dmSans.className} font-bold text-xl text-blue-600 drop-shadow-sm`}>murph</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 relative">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href))
              const isExactMatch = pathname === item.href
              const isCurrentActive = item.href === "/student" ? isExactMatch : isActive

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300 z-10",
                    isCurrentActive
                      ? "text-blue-600 bg-blue-100/50 shadow-sm"
                      : "text-slate-500 hover:text-slate-900 hover:bg-black/5"
                  )}
                >
                  <Icon className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    isCurrentActive && "scale-110"
                  )} />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* User Profile on Desktop with Wallet Balance */}
          {user && (
            <div className="hidden md:flex items-center gap-3">
              {/* Wallet Balance */}
              <WalletBalance userId="demo_user" />

              {/* User Avatar/Name */}
              <Link href="/student/settings" className="flex items-center gap-3 px-4 py-2 rounded-2xl hover:bg-black/5 transition-all border border-transparent hover:border-blue-500/10">
                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-500/20 flex items-center justify-center overflow-hidden shadow-inner">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-4 h-4 text-blue-600" />
                  )}
                </div>
                <span className="text-sm font-bold text-slate-700 tracking-tight capitalize">{user.firstName || user.email.split("@")[0]}</span>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 border-t border-blue-500/10 shadow-lg">
        <div className="flex items-center justify-around py-2.5">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href))
            const isExactMatch = pathname === item.href
            const isCurrentActive = item.href === "/student" ? isExactMatch : isActive

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1.5 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-90",
                  isCurrentActive
                    ? "text-blue-600"
                    : "text-slate-400"
                )}
              >
                <Icon className={cn(
                  "w-5 h-5 transition-all duration-300",
                  isCurrentActive && "scale-110 text-blue-600"
                )} />
                <span className={cn(
                  "transition-all duration-300",
                  isCurrentActive && "text-blue-600"
                )}>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative pb-24 md:pb-0">
        <PageTransition>
          {children}
        </PageTransition>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
