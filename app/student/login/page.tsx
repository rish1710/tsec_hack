"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { BookOpen, Mail, Lock, Eye, EyeOff, ArrowLeft, User } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUser } from "@/contexts/user-context"
import { Logo } from "@/components/logo"
import { PageTransition } from "@/components/page-transition"
import { DM_Sans } from "next/font/google"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["700"],
})

export default function StudentLoginPage() {
  const router = useRouter()
  const { login } = useUser()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const success = await login(email, password, "student", name)
      if (success) {
        // Log signin
        const signinLog = {
          email,
          name,
          role: "student",
          timestamp: new Date().toISOString()
        }
        const existingLogsStr = localStorage.getItem("murph_signins")
        const existingLogs = existingLogsStr ? JSON.parse(existingLogsStr) : []
        existingLogs.push(signinLog)
        localStorage.setItem("murph_signins", JSON.stringify(existingLogs))

        router.push("/student")
      } else {
        setError("invalid email or password")
      }
    } catch {
      setError("something went wrong. please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <PageTransition>
      <main className="min-h-screen relative bg-transparent">
        {/* Background is global via RootLayout */}

        <div className="relative flex flex-col items-center justify-center min-h-screen px-4 py-16">
          {/* Back Button */}
          <Link
            href="/"
            className="absolute top-6 left-6 flex items-center gap-2 text-slate-400 hover:text-cyan-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-[14px] font-medium">back</span>
          </Link>

          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <Logo size="md" showText={false} />
            <h1 className={`${dmSans.className} text-[22px] font-bold text-cyan-600`}>murph</h1>
          </div>

          {/* Login Card */}
          <Card className="w-full max-w-md bg-white/80 border-2 border-cyan-500/10 backdrop-blur-xl shadow-xl">
            <CardHeader className="text-center relative z-10">
              <div className="mx-auto p-3 rounded-2xl bg-cyan-50 border border-cyan-500/20 w-fit mb-4">
                <BookOpen className="w-7 h-7 text-cyan-600" />
              </div>
              <CardTitle className="text-[18px] font-bold text-slate-900 tracking-wide">student login</CardTitle>
              <CardDescription className="text-[14px] font-normal text-slate-500">
                sign in to start learning
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-500/20 text-red-600 text-[13px]">
                    {error}
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[14px] font-medium text-slate-600">your name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-600/70" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 bg-white/60 border-cyan-500/20 text-slate-900 placeholder:text-slate-400 text-[14px] backdrop-blur-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[14px] font-medium text-slate-600">email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-600/70" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-white/60 border-cyan-500/20 text-slate-900 placeholder:text-slate-400 text-[14px] backdrop-blur-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-[14px] font-medium text-slate-600">password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-600/70" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 bg-white/60 border-cyan-500/20 text-slate-900 placeholder:text-slate-400 text-[14px] backdrop-blur-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[13px]">
                  <label className="flex items-center gap-2 text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">
                    <input type="checkbox" className="rounded border-cyan-500/30 text-cyan-600 focus:ring-cyan-500 bg-white/60 accent-cyan-600" />
                    remember me
                  </label>
                  <Link href="#" className="text-cyan-600 hover:text-cyan-500 transition-colors">
                    forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="h-10 w-full rounded-full bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-300 pt-0.5"
                  disabled={isLoading}
                >
                  {isLoading ? "signing in..." : "sign in"}
                </button>

                <p className="text-center text-[13px] text-slate-500">
                  {"don't have an account? "}
                  <Link href="/student/signup" className="text-cyan-600 hover:text-cyan-500 font-medium transition-colors">
                    sign up
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </PageTransition>
  )
}
