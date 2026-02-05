"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Award, Mail, Lock, Eye, EyeOff, ArrowLeft, User } from "lucide-react"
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

export default function TeacherSignupPage() {
    const router = useRouter()
    const { signup } = useUser()
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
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
            const success = await signup(firstName, lastName, email, password, "teacher")
            if (success) {
                router.push("/teacher")
            } else {
                setError("could not create account. please try again.")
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
                <div className="relative flex flex-col items-center justify-center min-h-screen px-4 py-16">
                    {/* Back Button */}
                    <Link
                        href="/teacher/login"
                        className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="text-[14px] font-medium">back to login</span>
                    </Link>

                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-8">
                        <Logo size="md" showText={false} />
                        <h1 className={`${dmSans.className} text-[22px] font-bold text-cyan-400`}>murph</h1>
                    </div>

                    {/* Signup Card */}
                    <Card className="w-full max-w-md bg-black/70 border-2 border-cyan-500/20 backdrop-blur-xl shadow-2xl">
                        <CardHeader className="text-center">
                            <div className="mx-auto p-3 rounded-2xl bg-cyan-950/50 border border-cyan-500/30 w-fit mb-4">
                                <Award className="w-7 h-7 text-cyan-400" />
                            </div>
                            <CardTitle className="text-[18px] font-bold text-white tracking-wide">teacher sign up</CardTitle>
                            <CardDescription className="text-[14px] font-normal text-gray-400">
                                create an account to start sharing your knowledge
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {error && (
                                    <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-red-300 text-[13px]">
                                        {error}
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName" className="text-[14px] font-medium text-gray-300">first name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500/70" />
                                            <Input
                                                id="firstName"
                                                placeholder="jane"
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                                className="pl-10 bg-black/60 border-cyan-500/30 text-white placeholder:text-gray-600 text-[14px] backdrop-blur-sm focus:border-cyan-500 transition-all font-medium"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName" className="text-[14px] font-medium text-gray-300">last name</Label>
                                        <Input
                                            id="lastName"
                                            placeholder="smith"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            className="bg-black/60 border-cyan-500/30 text-white placeholder:text-gray-600 text-[14px] backdrop-blur-sm focus:border-cyan-500 transition-all font-medium"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-[14px] font-medium text-gray-300">email</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500/70" />
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="teacher@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="pl-10 bg-black/60 border-cyan-500/30 text-white placeholder:text-gray-600 text-[14px] backdrop-blur-sm focus:border-cyan-500 transition-all font-medium"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-[14px] font-medium text-gray-300">password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500/70" />
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="create a strong password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="pl-10 pr-10 bg-black/60 border-cyan-500/30 text-white placeholder:text-gray-600 text-[14px] backdrop-blur-sm focus:border-cyan-500 transition-all font-medium"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-cyan-400 transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="h-11 w-full mt-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-300 pt-0.5"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "creating account..." : "create account"}
                                </button>

                                <p className="text-center text-[13px] text-gray-400 mt-4">
                                    {"already have an account? "}
                                    <Link href="/teacher/login" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
                                        sign in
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
