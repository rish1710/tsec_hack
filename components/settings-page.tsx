"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { User, Palette, Bell, Moon, Sun, Monitor, LogOut, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { useUser } from "@/contexts/user-context"

const tabs = [
  { id: "profile", label: "profile", icon: User },
  { id: "appearance", label: "appearance", icon: Palette },
  { id: "preferences", label: "preferences", icon: Bell },
]

interface SettingsPageProps {
  role: "student" | "teacher"
}

export function SettingsPage({ role }: SettingsPageProps) {
  const router = useRouter()
  const { user, setUser, updateUserPhoto, logout } = useUser()
  const [activeTab, setActiveTab] = useState("profile")
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "")
      setLastName(user.lastName || "")
      setEmail(user.email || "")
    }
  }, [user])

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    if (!validTypes.includes(file.type)) {
      alert('please upload a valid image file (jpg, png, or webp)')
      return
    }

    // Validate file size (2mb max)
    const maxSize = 2 * 1024 * 1024 // 2mb in bytes
    if (file.size > maxSize) {
      alert('image size must be less than 2mb')
      return
    }

    // Convert to base64
    const reader = new FileReader()
    reader.onloadend = () => {
      const base64String = reader.result as string
      updateUserPhoto(base64String)
    }
    reader.readAsDataURL(file)
  }

  const handleSaveChanges = () => {
    if (user) {
      const updatedUser = {
        ...user,
        firstName,
        lastName,
        email,
      }
      setUser(updatedUser)
      localStorage.setItem("murph_user", JSON.stringify(updatedUser))
    }
  }

  const handleLogout = () => {
    const userName = user?.firstName || "user"
    // Logout will be handled on the goodbye page to allow transition
    router.push(`/goodbye?name=${encodeURIComponent(userName)}`)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">settings</h1>
        <p className="text-slate-500 font-medium">manage your account preferences</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-white/5 pb-4 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-2xl text-sm font-bold transition-all whitespace-nowrap",
                activeTab === tab.id
                  ? "bg-cyan-500 text-black shadow-[0_4px_15px_rgba(6,182,212,0.3)]"
                  : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <Card className="bg-white/80 backdrop-blur-xl border-cyan-500/20 shadow-xl rounded-3xl overflow-hidden">
          <CardHeader className="bg-black/5 border-b border-black/5">
            <CardTitle className="text-slate-900 text-xl font-bold tracking-tight">profile information</CardTitle>
            <CardDescription className="text-slate-500">update your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 pt-8">
            <div className="flex items-center gap-8">
              <div className="relative w-24 h-24 rounded-3xl bg-cyan-50 border-2 border-cyan-500/20 flex items-center justify-center overflow-hidden shadow-md">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-cyan-600" />
                )}
              </div>
              <div className="space-y-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handlePhotoChange}
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  className="hidden"
                />
                <Button
                  variant="outline"
                  className="rounded-full border-cyan-500/20 bg-cyan-50 text-cyan-600 hover:bg-cyan-600 hover:text-white font-bold h-11 px-6 transition-all"
                  onClick={() => fileInputRef.current?.click()}
                >
                  change photo
                </Button>
                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest pl-1">max 2mb, jpg/png/webp</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <Label htmlFor="firstName" className="text-slate-500 font-bold text-xs uppercase tracking-wider">first name</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="enter your first name"
                  className="bg-white/60 border-cyan-500/20 text-slate-900 placeholder:text-slate-400 rounded-xl h-12 focus:border-cyan-500 transition-all font-medium"
                />
              </div>
              <div className="space-y-2.5">
                <Label htmlFor="lastName" className="text-slate-500 font-bold text-xs uppercase tracking-wider">last name</Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="enter your last name"
                  className="bg-white/60 border-cyan-500/20 text-slate-900 placeholder:text-slate-400 rounded-xl h-12 focus:border-cyan-500 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="email" className="text-slate-500 font-bold text-xs uppercase tracking-wider">email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                className="bg-slate-50 border-black/5 text-slate-400 rounded-xl h-12 font-medium cursor-not-allowed"
                disabled
              />
              <p className="text-[11px] text-gray-600 font-medium">email cannot be changed</p>
            </div>

            {role === "teacher" && (
              <div className="space-y-2.5">
                <Label htmlFor="rate" className="text-slate-500 font-bold text-xs uppercase tracking-wider">rate per minute (Rs.)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-600/50" />
                  <Input
                    id="rate"
                    type="number"
                    defaultValue="5"
                    className="pl-11 bg-white/60 border-cyan-500/20 text-slate-900 rounded-xl h-12 focus:border-cyan-500 transition-all font-bold"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4 pt-4">
              <Button onClick={handleSaveChanges} className="bg-cyan-500 hover:bg-cyan-400 text-black font-black px-8 h-12 rounded-full shadow-[0_4px_15px_rgba(6,182,212,0.3)] transition-all">
                save changes
              </Button>
              <Button onClick={handleLogout} variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white font-bold h-12 px-8 rounded-full transition-all">
                <LogOut className="w-4 h-4 mr-2" />
                logout
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Appearance Tab */}
      {activeTab === "appearance" && (
        <Card className="bg-white/80 backdrop-blur-xl border-cyan-500/20 shadow-xl rounded-3xl overflow-hidden">
          <CardHeader className="bg-black/5 border-b border-black/5">
            <CardTitle className="text-slate-900 text-xl font-bold tracking-tight">appearance</CardTitle>
            <CardDescription className="text-slate-500">customize how murph looks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 pt-8">
            <div className="space-y-4">
              <Label className="text-slate-500 font-bold text-xs uppercase tracking-widest">theme</Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: "dark", label: "dark", icon: Moon },
                  { id: "light", label: "light", icon: Sun },
                  { id: "system", label: "system", icon: Monitor }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id as any)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all group",
                      theme === t.id
                        ? "border-cyan-500 bg-cyan-50 text-cyan-600"
                        : "border-black/5 bg-black/5 text-slate-400 hover:border-black/10"
                    )}
                  >
                    <t.icon className={cn("w-6 h-6 transition-all", theme === t.id ? "scale-110 drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" : "group-hover:text-gray-300")} />
                    <span className="font-bold text-[12px] tracking-wider uppercase">{t.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 font-medium">note: murph currently defaults to a clean Light Mode for all users.</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Preferences Tab */}
      {activeTab === "preferences" && (
        <Card className="bg-white/80 backdrop-blur-xl border-cyan-500/20 shadow-xl rounded-3xl overflow-hidden">
          <CardHeader className="bg-black/5 border-b border-black/5">
            <CardTitle className="text-slate-900 text-xl font-bold tracking-tight">preferences</CardTitle>
            <CardDescription className="text-slate-500">manage your notification and session preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 pt-4">
            {[
              { label: "email notifications", description: "receive email updates about sessions" },
              { label: "push notifications", description: "receive push notifications on your device" },
              { label: "session reminders", description: "get reminded before scheduled sessions" },
              { label: "cost alerts", description: "alert when session cost reaches limit", condition: role === "student" },
              { label: "new student alerts", description: "get notified when new students join", condition: role === "teacher" }
            ].map((pref, i) => (
              (pref.condition === undefined || pref.condition) && (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-black/5 transition-colors border-b border-black/5 last:border-0 group">
                  <div className="space-y-0.5">
                    <Label className="text-slate-700 font-bold text-sm tracking-tight group-hover:text-cyan-600 transition-colors">{pref.label}</Label>
                    <p className="text-xs text-slate-500 font-medium">{pref.description}</p>
                  </div>
                  <Switch defaultChecked className="data-[state=checked]:bg-cyan-500" />
                </div>
              )
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
