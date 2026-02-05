"use client"

import { useEffect, useState } from "react"
import { DollarSign, Users, Clock, Star, TrendingUp, AlertCircle, Shield, Eye, CheckCircle, Info, Video, Sparkles } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { useUser } from "@/contexts/user-context"
import { VideoCard } from "@/components/teacher/video-card"
import { AnalyticsTimeline } from "@/components/teacher/analytics-timeline"
import { PaywallCard } from "@/components/teacher/paywall-card"

type TeacherStats = {
  engagement_band: string
  credibility_weighted_average_rating: number
  trend_summary: string
}

type VideoData = {
  id: string
  title: string
  duration_seconds: number
  views: number
  avg_retention: number
  is_published: boolean
}

type AnalyticsDataResponse = {
  video_id: string
  timeline: any[]
  summary_text: string
}

type FeatureAccessResponse = {
  features: {
    feature_name: string
    is_unlocked: boolean
    message: string
  }[]
}

const reviews = [
  {
    id: 1,
    student: "vikram s.",
    rating: 5,
    comment: "excellent explanation of complex concepts. made recursion easy to understand!",
    credibility: "high",
    sessions: 15,
    watchRatio: 0.92,
    quizScore: 0.88,
    engagementScore: 0.89,
    date: "2 hours ago",
  },
  {
    id: 2,
    student: "ananya r.",
    rating: 5,
    comment: "very patient and knowledgeable. helped me debug my code step by step.",
    credibility: "high",
    sessions: 8,
    watchRatio: 0.85,
    quizScore: 0.76,
    engagementScore: 0.82,
    date: "5 hours ago",
  },
  {
    id: 3,
    student: "new user",
    rating: 3,
    comment: "session was okay.",
    credibility: "low",
    sessions: 1,
    watchRatio: 0.35,
    quizScore: null,
    engagementScore: 0.28,
    date: "1 day ago",
  },
  {
    id: 4,
    student: "prateek m.",
    rating: 5,
    comment: "best python teacher on the platform. clear explanations and practical examples.",
    credibility: "high",
    sessions: 22,
    watchRatio: 0.95,
    quizScore: 0.92,
    engagementScore: 0.94,
    date: "1 day ago",
  },
]

export default function TeacherDashboard() {
  const { user } = useUser()
  const [statsData, setStatsData] = useState<TeacherStats | null>(null)

  // New State for Features
  const [videos, setVideos] = useState<VideoData[]>([])
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null)
  const [analyticsData, setAnalyticsData] = useState<AnalyticsDataResponse | null>(null)
  const [features, setFeatures] = useState<FeatureAccessResponse["features"]>([])
  const [loadingAnalytics, setLoadingAnalytics] = useState(false)

  useEffect(() => {
    // 1. Fetch Dashboard Stats
    fetch("http://127.0.0.1:8000/teacher/dashboard")
      .then(res => res.json())
      .then(data => setStatsData(data))
      .catch(err => console.error(err))

    // 2. Fetch Videos
    fetch("http://127.0.0.1:8000/teacher/videos")
      .then(res => res.json())
      .then(data => {
        setVideos(data)
        if (data.length > 0) {
          setSelectedVideoId(data[0].id) // Default select first
        }
      })
      .catch(err => console.error("Failed to fetch videos", err))

    // 3. Fetch Features
    fetch("http://127.0.0.1:8000/teacher/features")
      .then(res => res.json())
      .then(data => setFeatures(data.features))
      .catch(err => console.error("Failed to fetch features", err))
  }, [])

  // Fetch Analytics when selectedVideoId changes
  useEffect(() => {
    if (!selectedVideoId) return

    setLoadingAnalytics(true)
    fetch(`http://127.0.0.1:8000/teacher/analytics/${selectedVideoId}`)
      .then(res => res.json())
      .then(data => {
        setAnalyticsData(data)
        setLoadingAnalytics(false)
      })
      .catch(err => {
        console.error("Failed to fetch analytics", err)
        setLoadingAnalytics(false)
      })
  }, [selectedVideoId])

  if (!statsData) return <div className="p-8 text-cyan-600 font-bold">loading dashboard...</div>

  const stats = [
    {
      title: "today's earnings",
      value: "Rs. 2,450",
      change: "+12%",
      icon: DollarSign,
    },
    {
      title: "engagement band",
      value: statsData.engagement_band.toLowerCase(),
      change: "live",
      icon: Users,
    },
    {
      title: "weighted rating",
      value: statsData.credibility_weighted_average_rating.toFixed(1),
      change: "top 5%",
      icon: Star,
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tighter leading-tight animate-in fade-in duration-700 capitalize">
          welcome back, {user?.firstName || "teacher"}
        </h1>
        <p className="text-slate-500 font-medium">{statsData.trend_summary.toLowerCase()}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-[24px]">
              <CardContent className="pt-6 px-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">{stat.title}</p>
                    <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                    <p className="text-[11px] font-bold text-blue-500 mt-2 flex items-center gap-1.5 uppercase tracking-tight">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {stat.change}
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100">
                    <Icon className="w-6 h-6 text-blue-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* NEW: Videos & Analytics Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column: Video List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Video className="w-5 h-5 text-blue-500" />
            your videos
          </h2>
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                {...video}
                isSelected={selectedVideoId === video.id}
                onClick={() => setSelectedVideoId(video.id)}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Detailed Analytics */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            video performance
          </h2>
          <Card className="bg-white border-slate-200 rounded-[32px] overflow-hidden shadow-sm h-full min-h-[400px]">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg text-slate-900">
                retention & revenue analysis
              </CardTitle>
              <CardDescription>
                hover to visualize drop-offs and realized earnings
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {loadingAnalytics ? (
                <div className="h-64 flex items-center justify-center text-slate-400 animate-pulse">
                  loading analytics...
                </div>
              ) : analyticsData ? (
                <AnalyticsTimeline
                  data={analyticsData.timeline}
                  summaryText={analyticsData.summary_text}
                  videoTitle={videos.find(v => v.id === selectedVideoId)?.title}
                />
              ) : (
                <div className="h-64 flex items-center justify-center text-slate-400">
                  select a video to view analytics
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* NEW: Paywalled Features */}
      <section>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, idx) => (
            <PaywallCard
              key={idx}
              featureName={feature.feature_name}
              isUnlocked={feature.is_unlocked}
              message={feature.message}
            />
          ))}
        </div>
      </section>


      {/* Review Insights Section (Existing) */}
      <Card className="bg-white/80 backdrop-blur-xl border-cyan-500/10 rounded-[40px] overflow-hidden shadow-xl">
        <CardHeader className="bg-black/5 border-b border-black/5 px-8 pt-8 pb-6">
          <CardTitle className="flex items-center gap-3 text-slate-900 text-xl font-bold tracking-tight">
            <Star className="w-6 h-6 text-cyan-600" />
            review insights
          </CardTitle>
          <CardDescription className="text-slate-500 font-medium mt-1">
            reviews weighted by engagement score - higher engagement means more influence
          </CardDescription>
        </CardHeader>
        <CardContent className="px-8 py-6 space-y-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className={cn(
                "p-6 rounded-[32px] border transition-all duration-300",
                review.credibility === "high"
                  ? "bg-cyan-50 border-cyan-500/20 hover:border-cyan-500/50 shadow-sm"
                  : "bg-black/5 border-black/5 opacity-60 contrast-75"
              )}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-bold text-slate-900 text-base">{review.student}</span>
                  {review.credibility === "high" ? (
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-700 border border-cyan-500/20 font-black uppercase tracking-widest shadow-sm">
                      verified learner
                    </span>
                  ) : (
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-200 text-slate-500 flex items-center gap-1.5 font-black uppercase tracking-widest">
                      <AlertCircle className="w-3.5 h-3.5" />
                      low weight
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < review.rating ? "text-cyan-400 fill-current drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]" : "text-gray-800"
                      )}
                    />
                  ))}
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4 font-normal italic">"{review.comment}"</p>
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{review.sessions} sessions</span>
                <span className="bg-slate-100 px-2 py-0.5 rounded-md border border-black/5">{review.date}</span>
                {review.credibility === "high" && (
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-500/20 shadow-sm">
                    <Info className="w-3.5 h-3.5" />
                    engagement: {Math.round(review.engagementScore * 100)}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Footer Info */}
      <div className="text-center text-slate-400 text-xs py-8 opacity-60">
        murph teacher dashboard v2.0 • powered by engagement-weighted analytics
      </div>
    </div>
  )
}
