import Link from "next/link"
import { GraduationCap, BookOpen, Users, Clock, DollarSign, Star, Award, Scale, Shield, RefreshCcw, Sparkles, BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-primary/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_var(--tw-gradient-stops))] from-orange-200/30 via-transparent to-transparent pointer-events-none" />
      
      <div className="relative flex flex-col items-center px-4 py-16">
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center mb-8 text-center pt-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl glass-card shadow-lg shadow-primary/20">
              <GraduationCap className="w-10 h-10 text-orange-600" />
            </div>
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Murph</h1>
          </div>
          <p className="text-2xl font-medium text-orange-600 mb-2">Learn by the minute</p>
          <p className="text-muted-foreground text-lg max-w-md">Pay only for what you watch. Fair reviews. Transparent pricing. Ethical AI.</p>
        </div>

        {/* Platform Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-4xl mb-10">
          <div className="glass-card p-4 rounded-2xl text-center">
            <RefreshCcw className="w-6 h-6 text-orange-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">Auto Refunds</p>
            <p className="text-xs text-muted-foreground">Unused time returned</p>
          </div>
          <div className="glass-card p-4 rounded-2xl text-center">
            <Shield className="w-6 h-6 text-orange-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">Fair Reviews</p>
            <p className="text-xs text-muted-foreground">Credibility weighted</p>
          </div>
          <div className="glass-card p-4 rounded-2xl text-center">
            <Sparkles className="w-6 h-6 text-orange-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">AI Guidance</p>
            <p className="text-xs text-muted-foreground">Murph helps decide</p>
          </div>
          <div className="glass-card p-4 rounded-2xl text-center">
            <BarChart3 className="w-6 h-6 text-orange-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">Explainable</p>
            <p className="text-xs text-muted-foreground">No black-box AI</p>
          </div>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl">
          {/* Student Card */}
          <Card className="group relative overflow-hidden glass-card hover:shadow-xl hover:shadow-orange-200/30 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-orange-100">
                  <BookOpen className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle className="text-2xl text-card-foreground">Student</CardTitle>
              </div>
              <CardDescription className="text-base text-muted-foreground">
                Discover sessions, learn at your pace, and pay only for the time you use.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative space-y-4">
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-600">
                  <DollarSign className="w-5 h-5 text-orange-500" />
                  <span>Pay only for what you watch</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <RefreshCcw className="w-5 h-5 text-orange-500" />
                  <span>Automatic refunds for unused time</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Sparkles className="w-5 h-5 text-orange-500" />
                  <span>Murph AI guides your learning</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Clock className="w-5 h-5 text-orange-500" />
                  <span>Discounted revisits and bundles</span>
                </li>
              </ul>
              <Button asChild className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200/50">
                <Link href="/student/login">Continue as Student</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Teacher Card */}
          <Card className="group relative overflow-hidden glass-card hover:shadow-xl hover:shadow-orange-200/30 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-orange-100">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle className="text-2xl text-card-foreground">Teacher</CardTitle>
              </div>
              <CardDescription className="text-base text-muted-foreground">
                Teach flexibly, get paid instantly, and earn bonuses for quality.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative space-y-4">
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-600">
                  <Shield className="w-5 h-5 text-orange-500" />
                  <span>Protection from unfair reviews</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <BarChart3 className="w-5 h-5 text-orange-500" />
                  <span>Engagement-weighted grading</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <DollarSign className="w-5 h-5 text-orange-500" />
                  <span>Set your price, earn bonuses</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Scale className="w-5 h-5 text-orange-500" />
                  <span>Transparent, explainable evaluation</span>
                </li>
              </ul>
              <Button asChild className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200/50">
                <Link href="/teacher/login">Continue as Teacher</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
