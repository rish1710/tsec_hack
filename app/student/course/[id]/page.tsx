"use client"

import { useParams, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { ArrowLeft, Clock, DollarSign, Star, Users, BookOpen, CheckCircle, Play } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Course {
    id: string
    title: string
    category: string
    description: string
    duration_minutes: number
    price_per_minute: number
    estimated_cost: number
    teacher: string
    level: string
    prerequisites: string[]
    syllabus: string[]
    rating: number
    students_enrolled: number
    tags: string[]
}

export default function CoursePage() {
    const params = useParams()
    const router = useRouter()
    const courseId = params.id as string

    const [course, setCourse] = useState<Course | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        if (courseId) {
            fetch(`http://127.0.0.1:8000/courses/${courseId}`)
                .then(res => {
                    if (!res.ok) throw new Error("Course not found")
                    return res.json()
                })
                .then(data => {
                    setCourse(data)
                    setLoading(false)
                })
                .catch(err => {
                    console.error(err)
                    setError(true)
                    setLoading(false)
                })
        }
    }, [courseId])

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto px-4 py-8">
                <div className="animate-pulse space-y-6">
                    <div className="h-8 bg-cyan-950/40 rounded w-1/3"></div>
                    <div className="h-64 bg-cyan-950/20 rounded-3xl"></div>
                    <div className="h-48 bg-cyan-950/20 rounded-3xl"></div>
                </div>
            </div>
        )
    }

    if (error || !course) {
        return (
            <div className="max-w-5xl mx-auto px-4 py-8 text-center flex flex-col items-center justify-center min-h-[60vh]">
                <h1 className="text-2xl font-bold text-white mb-4 tracking-tight">course not found</h1>
                <p className="text-gray-400 mb-6 font-medium">the course you're looking for doesn't exist.</p>
                <Button onClick={() => router.push("/student")} className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full px-8 h-12 transition-all">
                    back to dashboard
                </Button>
            </div>
        )
    }

    const handleStartSession = () => {
        router.push("/student/live")
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
            {/* Back Button */}
            <Link href="/student" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
                <ArrowLeft className="w-4 h-4" />
                back to dashboard
            </Link>

            {/* Course Header */}
            <div className="space-y-6">
                <div className="flex items-start justify-between">
                    <div className="space-y-3">
                        <Badge className="bg-cyan-950/50 text-cyan-400 border border-cyan-500/30 font-bold tracking-tight px-3 py-1 rounded-full uppercase text-[10px]">{course.category}</Badge>
                        <h1 className="text-[40px] font-bold text-white tracking-tighter leading-tight drop-shadow-xl">{course.title.toLowerCase()}</h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 bg-white/5 py-3 px-5 rounded-2xl border border-white/5 backdrop-blur-sm w-fit">
                            <div className="flex items-center gap-1.5 font-bold text-cyan-400">
                                <Star className="w-4 h-4 fill-current" />
                                <span>{course.rating}</span>
                            </div>
                            <div className="flex items-center gap-1.5 font-medium">
                                <Users className="w-4 h-4 text-gray-500" />
                                <span>{course.students_enrolled.toLocaleString()} students</span>
                            </div>
                            <div className="flex items-center gap-1.5 font-medium">
                                <BookOpen className="w-4 h-4 text-gray-500" />
                                <span>{course.level.toLowerCase()}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Teacher Info */}
                <div className="flex items-center gap-4 p-5 rounded-3xl bg-black/60 border border-white/10 backdrop-blur-xl shadow-2xl w-fit">
                    <div className="w-14 h-14 rounded-full bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center shadow-inner">
                        <span className="text-xl font-bold text-cyan-400">{course.teacher.charAt(0).toLowerCase()}</span>
                    </div>
                    <div>
                        <p className="text-[12px] font-bold text-gray-500 tracking-wider">taught by</p>
                        <p className="font-bold text-white text-lg">{course.teacher.toLowerCase()}</p>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8 items-start">
                {/* Left Column - Course Details */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Description */}
                    <Card className="bg-black/70 backdrop-blur-xl border-cyan-500/20 shadow-2xl rounded-3xl overflow-hidden">
                        <CardHeader className="bg-white/5 border-b border-white/5">
                            <CardTitle className="text-white text-xl font-bold tracking-tight">about this course</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <p className="text-gray-300 leading-relaxed font-normal">{course.description.toLowerCase()}</p>
                        </CardContent>
                    </Card>

                    {/* Syllabus */}
                    <Card className="bg-black/70 backdrop-blur-xl border-cyan-500/20 shadow-2xl rounded-3xl overflow-hidden">
                        <CardHeader className="bg-white/5 border-b border-white/5">
                            <CardTitle className="text-white text-xl font-bold tracking-tight">what you'll learn</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {course.syllabus.map((topic, index) => (
                                    <li key={index} className="flex items-start gap-3 p-3 rounded-2xl bg-cyan-950/20 border border-cyan-500/10">
                                        <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-200 text-sm font-medium">{topic.toLowerCase()}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Prerequisites */}
                    {course.prerequisites.length > 0 && (
                        <Card className="bg-black/70 backdrop-blur-xl border-cyan-500/20 shadow-2xl rounded-3xl overflow-hidden">
                            <CardHeader className="bg-white/5 border-b border-white/5">
                                <CardTitle className="text-white text-xl font-bold tracking-tight">prerequisites</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <ul className="space-y-3">
                                    {course.prerequisites.map((prereq, index) => (
                                        <li key={index} className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_rgba(6,182,212,0.8)]"></div>
                                            <span className="text-gray-300 font-medium">{prereq.toLowerCase()}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2.5">
                        {course.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="border-cyan-500/30 text-cyan-400 bg-cyan-950/20 px-3 py-1 font-bold text-[11px] tracking-wide hover:bg-cyan-950/40 transition-colors">
                                {tag.toLowerCase()}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Right Column - Pricing & CTA */}
                <div className="space-y-6">
                    <Card className="bg-black/80 backdrop-blur-2xl border-2 border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-[40px] overflow-hidden sticky top-24">
                        <CardContent className="pt-8 space-y-8">
                            {/* Pricing */}
                            <div className="space-y-6">
                                <div className="text-center p-6 rounded-[32px] bg-gradient-to-br from-cyan-950/40 to-black/40 border border-cyan-500/30 shadow-inner">
                                    <div className="flex items-baseline justify-center gap-1 mb-1">
                                        <span className="text-4xl font-black text-white tracking-tighter">Rs. {course.estimated_cost}</span>
                                    </div>
                                    <p className="text-[12px] font-bold text-cyan-400/70 tracking-widest uppercase">estimated total cost</p>
                                </div>

                                <div className="space-y-4 px-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5 text-gray-400">
                                            <Clock className="w-5 h-5 text-gray-500" />
                                            <span className="font-semibold text-sm">duration</span>
                                        </div>
                                        <span className="font-bold text-white tracking-wide">{course.duration_minutes} min</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5 text-gray-400">
                                            <DollarSign className="w-5 h-5 text-gray-500" />
                                            <span className="font-semibold text-sm">rate</span>
                                        </div>
                                        <span className="font-bold text-cyan-400 tracking-wide">Rs. {course.price_per_minute}/min</span>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Button */}
                            <Button
                                onClick={handleStartSession}
                                className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-black py-8 text-xl rounded-2xl shadow-[0_10px_30px_rgba(6,182,212,0.4)] hover:shadow-[0_15px_40px_rgba(6,182,212,0.5)] transform hover:scale-[1.02] active:scale-[0.98] transition-all"
                            >
                                <Play className="w-6 h-6 mr-2 fill-current" />
                                start learning now
                            </Button>

                            {/* Additional Info */}
                            <div className="pt-6 border-t border-white/5 space-y-3 text-[11px] font-bold text-gray-400 tracking-wide">
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-3.5 h-3.5 text-cyan-500" />
                                    pay only for time watched
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-3.5 h-3.5 text-cyan-500" />
                                    auto-refund for unwatched content
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-3.5 h-3.5 text-cyan-500" />
                                    credibility-weighted pricing
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
