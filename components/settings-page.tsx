"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { User, Palette, Bell, Moon, Sun, Monitor, LogOut } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { useUser } from "@/contexts/user-context"

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "preferences", label: "Preferences", icon: Bell },
]

interface SettingsPageProps {
  role: "student" | "teacher"
}

export function SettingsPage({ role }: SettingsPageProps) {
  const router = useRouter()
  const { user, setUser, logout } = useUser()
  const [activeTab, setActiveTab] = useState("profile")
  const [theme, setTheme] = useState<"dark" | "light" | "system">("light")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "")
      setLastName(user.lastName || "")
      setEmail(user.email || "")
    }
  }, [user])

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
    logout()
    router.push("/")
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-orange-100/50 pb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                activeTab === tab.id
                  ? "bg-orange-100 text-orange-600"
                  : "text-gray-500 hover:text-gray-700 hover:bg-orange-50"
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
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-foreground">Profile Information</CardTitle>
            <CardDescription className="text-muted-foreground">Update your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center">
                <User className="w-10 h-10 text-orange-600" />
              </div>
              <Button variant="outline" className="border-orange-200/50 text-foreground hover:bg-orange-50 bg-white/50">
                Change Photo
              </Button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-foreground">First Name</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter your first name"
                  className="bg-white/80 border-orange-100/50 text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-foreground">Last Name</Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter your last name"
                  className="bg-white/80 border-orange-100/50 text-foreground"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/80 border-orange-100/50 text-foreground"
                disabled
              />
              <p className="text-xs text-muted-foreground">Email cannot be changed</p>
            </div>
            {role === "teacher" && (
              <div className="space-y-2">
                <Label htmlFor="rate" className="text-foreground">Rate per Minute (Rs.)</Label>
                <Input
                  id="rate"
                  type="number"
                  defaultValue="5"
                  className="bg-white/80 border-orange-100/50 text-foreground"
                />
              </div>
            )}
            <div className="flex gap-3">
              <Button onClick={handleSaveChanges} className="bg-orange-500 hover:bg-orange-600 text-white">
                Save Changes
              </Button>
              <Button onClick={handleLogout} variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Appearance Tab */}
      {activeTab === "appearance" && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-foreground">Appearance</CardTitle>
            <CardDescription className="text-muted-foreground">Customize how Murph looks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label className="text-foreground">Theme</Label>
              <div className="flex gap-3">
                <button
                  onClick={() => setTheme("dark")}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 rounded-xl border transition-all",
                    theme === "dark"
                      ? "border-orange-300 bg-orange-100 text-orange-600"
                      : "border-orange-100 bg-white text-gray-500 hover:border-orange-200"
                  )}
                >
                  <Moon className="w-5 h-5" />
                  Dark
                </button>
                <button
                  onClick={() => setTheme("light")}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 rounded-xl border transition-all",
                    theme === "light"
                      ? "border-orange-300 bg-orange-100 text-orange-600"
                      : "border-orange-100 bg-white text-gray-500 hover:border-orange-200"
                  )}
                >
                  <Sun className="w-5 h-5" />
                  Light
                </button>
                <button
                  onClick={() => setTheme("system")}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 rounded-xl border transition-all",
                    theme === "system"
                      ? "border-orange-300 bg-orange-100 text-orange-600"
                      : "border-orange-100 bg-white text-gray-500 hover:border-orange-200"
                  )}
                >
                  <Monitor className="w-5 h-5" />
                  System
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Preferences Tab */}
      {activeTab === "preferences" && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-foreground">Preferences</CardTitle>
            <CardDescription className="text-muted-foreground">Manage your notification and session preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-foreground">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive email updates about sessions</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-foreground">Push Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive push notifications on your device</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-foreground">Session Reminders</Label>
                <p className="text-sm text-muted-foreground">Get reminded before scheduled sessions</p>
              </div>
              <Switch defaultChecked />
            </div>
            {role === "student" && (
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">Cost Alerts</Label>
                  <p className="text-sm text-muted-foreground">Alert when session cost reaches limit</p>
                </div>
                <Switch defaultChecked />
              </div>
            )}
            {role === "teacher" && (
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground">New Student Alerts</Label>
                  <p className="text-sm text-muted-foreground">Get notified when new students join</p>
                </div>
                <Switch defaultChecked />
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
