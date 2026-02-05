"use client"

import { useState } from "react"
import Link from "next/link"
import { BookOpen, Award, DollarSign, RefreshCcw, Sparkles, BarChart3, Shield, Scale, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Logo } from "@/components/logo"
import { PageTransition } from "@/components/page-transition"

import { Inter, DM_Sans } from "next/font/google"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["700"],
})

export default function LandingPage() {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleLogoClick = () => {
    setIsExpanded(true)
  }

  return (
    <PageTransition>
      <main className="min-h-screen relative overflow-hidden bg-transparent">
        {/* Background is global via RootLayout */}

        {/* Initial State - Just the Logo */}
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-4 transition-all duration-[1200ms] ${isExpanded ? 'opacity-0 pointer-events-none scale-110' : 'opacity-100 scale-100'}`}
        >
          {/* Light Overlay for Global Video on Landing */}
          <div className="absolute inset-0 bg-white/40 z-[-1]" />

          <div
            onClick={handleLogoClick}
            className="cursor-pointer transform transition-all duration-700 hover:scale-105 glow-blue-hover z-10"
          >
            <img
              src="/final_logo_blue_murph.png"
              alt="murph logo"
              className="w-80 h-80 md:w-96 md:h-96 object-contain drop-shadow-2xl"
            />
          </div>
          <p className="mt-12 text-blue-600/90 text-[16px] font-medium tracking-wide animate-pulse z-10">click to enter</p>
        </div>

        {/* Expanded State - Student/Teacher Choice */}
        <div
          className={`absolute inset-0 z-10 overflow-y-auto flex flex-col items-center justify-start py-16 px-4 transition-all duration-[1200ms] ${isExpanded ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
        >
          <div className="max-w-6xl w-full space-y-12 my-auto">
            {/* Logo and Branding */}
            <div className={`flex flex-col items-center gap-4 transition-all duration-[1200ms] delay-100 ${isExpanded ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
              <Logo size="lg" showText={false} />
              <h1 className={`${dmSans.className} text-[56px] md:text-[64px] font-bold tracking-tight text-blue-600 drop-shadow-xl glow-blue-light`}>
                murph
              </h1>
              <h2 className="text-[28px] md:text-[32px] font-semibold text-slate-900 leading-tight transition-colors">
                ai assistant
              </h2>
              <p className="text-[14px] md:text-[15px] font-normal text-slate-600 max-w-2xl mx-auto leading-relaxed text-center">
                automated, pay-per-minute learning powered by ethical ai.
                pay only for what you watch. fair reviews. transparent pricing.
              </p>
            </div>

            {/* Platform Highlights */}
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto transition-all duration-[1200ms] delay-200 ${isExpanded ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
              <div className="backdrop-blur-xl bg-white/60 border border-blue-500/30 p-4 rounded-2xl text-center hover:bg-white/80 transition-all duration-300 shadow-sm">
                <RefreshCcw className="w-5 h-5 text-blue-600 mx-auto mb-2" />
                <p className="text-[13px] font-medium text-slate-900">auto refunds</p>
                <p className="text-[11px] text-slate-500">unused time returned</p>
              </div>
              <div className="backdrop-blur-xl bg-white/60 border border-blue-500/30 p-4 rounded-2xl text-center hover:bg-white/80 transition-all duration-300 shadow-sm">
                <Shield className="w-5 h-5 text-blue-600 mx-auto mb-2" />
                <p className="text-[13px] font-medium text-slate-900">fair reviews</p>
                <p className="text-[11px] text-slate-500">credibility weighted</p>
              </div>
              <div className="backdrop-blur-xl bg-white/60 border border-blue-500/30 p-4 rounded-2xl text-center hover:bg-white/80 transition-all duration-300 shadow-sm">
                <Sparkles className="w-5 h-5 text-blue-600 mx-auto mb-2" />
                <p className="text-[13px] font-medium text-slate-900">ai guidance</p>
                <p className="text-[11px] text-slate-500">murph helps decide</p>
              </div>
              <div className="backdrop-blur-xl bg-white/60 border border-blue-500/30 p-4 rounded-2xl text-center hover:bg-white/80 transition-all duration-300 shadow-sm">
                <BarChart3 className="w-5 h-5 text-blue-600 mx-auto mb-2" />
                <p className="text-[13px] font-medium text-slate-900">explainable</p>
                <p className="text-[11px] text-slate-500">no black-box ai</p>
              </div>
            </div>

            {/* Choose Your Path - Student/Teacher Cards */}
            <div className={`transition-all duration-[1200ms] delay-300 ${isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <h3 className="text-[24px] font-semibold text-center text-slate-900 mb-8">choose your path</h3>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto pb-16">
                {/* Student Card */}
                <Card className="group relative overflow-hidden bg-white/80 border-2 border-blue-500/20 hover:border-blue-500/40 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-xl bg-blue-50/50 border border-blue-500/20">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <CardTitle className="text-[18px] font-bold text-slate-900 tracking-wide">student</CardTitle>
                    </div>
                    <CardDescription className="text-[14px] font-normal text-slate-600">
                      discover sessions, learn at your pace, and pay only for the time you use.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative z-10 space-y-6">
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3 text-[14px] text-slate-600 group-hover:text-slate-900 transition-colors">
                        <DollarSign className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>pay only for what you watch</span>
                      </li>
                      <li className="flex items-center gap-3 text-[14px] text-slate-600 group-hover:text-slate-900 transition-colors">
                        <RefreshCcw className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>automatic refunds for unused time</span>
                      </li>
                      <li className="flex items-center gap-3 text-[14px] text-slate-600 group-hover:text-slate-900 transition-colors">
                        <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>murph ai guides your learning</span>
                      </li>
                      <li className="flex items-center gap-3 text-[14px] text-slate-600 group-hover:text-slate-900 transition-colors">
                        <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>discounted revisits and bundles</span>
                      </li>
                    </ul>
                    <Link href="/student/login" className="block mt-2">
                      <button className="h-12 w-full rounded-full bg-blue-500 hover:bg-blue-400 text-white text-sm font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all duration-300">
                        continue as student
                      </button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Teacher Card */}
                <Card className="group relative overflow-hidden bg-white/80 border-2 border-blue-500/20 hover:border-blue-500/40 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-xl bg-blue-50/50 border border-blue-500/20">
                        <Award className="w-5 h-5 text-blue-600" />
                      </div>
                      <CardTitle className="text-[18px] font-bold text-slate-900 tracking-wide">teacher</CardTitle>
                    </div>
                    <CardDescription className="text-[14px] font-normal text-slate-600">
                      teach flexibly, get paid instantly, and earn bonuses for quality.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative z-10 space-y-6">
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3 text-[14px] text-slate-600 group-hover:text-slate-900 transition-colors">
                        <Shield className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>protection from unfair reviews</span>
                      </li>
                      <li className="flex items-center gap-3 text-[14px] text-slate-600 group-hover:text-slate-900 transition-colors">
                        <BarChart3 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>engagement-weighted grading</span>
                      </li>
                      <li className="flex items-center gap-3 text-[14px] text-slate-600 group-hover:text-slate-900 transition-colors">
                        <DollarSign className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>set your price, earn bonuses</span>
                      </li>
                      <li className="flex items-center gap-3 text-[14px] text-slate-600 group-hover:text-slate-900 transition-colors">
                        <Scale className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>transparent, explainable evaluation</span>
                      </li>
                    </ul>
                    <Link href="/teacher/login" className="block mt-2">
                      <button className="h-12 w-full rounded-full bg-blue-500 hover:bg-blue-400 text-white text-sm font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all duration-300">
                        continue as teacher
                      </button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  )
}
