import { DollarSign, Users, Clock, Star, TrendingUp, AlertCircle, Shield, Eye, CheckCircle, Info } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "Today's Earnings",
    value: "Rs. 2,450",
    change: "+12%",
    icon: DollarSign,
  },
  {
    title: "Active Sessions",
    value: "3",
    change: "Live now",
    icon: Users,
  },
  {
    title: "Weighted Rating",
    value: "4.8",
    change: "Top 5%",
    icon: Star,
  },
]

const reviews = [
  {
    id: 1,
    student: "Vikram S.",
    rating: 5,
    comment: "Excellent explanation of complex concepts. Made recursion easy to understand!",
    credibility: "high",
    sessions: 15,
    watchRatio: 0.92,
    quizScore: 0.88,
    engagementScore: 0.89,
    date: "2 hours ago",
  },
  {
    id: 2,
    student: "Ananya R.",
    rating: 5,
    comment: "Very patient and knowledgeable. Helped me debug my code step by step.",
    credibility: "high",
    sessions: 8,
    watchRatio: 0.85,
    quizScore: 0.76,
    engagementScore: 0.82,
    date: "5 hours ago",
  },
  {
    id: 3,
    student: "New User",
    rating: 3,
    comment: "Session was okay.",
    credibility: "low",
    sessions: 1,
    watchRatio: 0.35,
    quizScore: null,
    engagementScore: 0.28,
    date: "1 day ago",
  },
  {
    id: 4,
    student: "Prateek M.",
    rating: 5,
    comment: "Best Python teacher on the platform. Clear explanations and practical examples.",
    credibility: "high",
    sessions: 22,
    watchRatio: 0.95,
    quizScore: 0.92,
    engagementScore: 0.94,
    date: "1 day ago",
  },
]

export default function TeacherDashboard() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Welcome back, Priya</h1>
        <p className="text-muted-foreground">{"Here's how your teaching is performing today."}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="glass-card hover:shadow-xl hover:shadow-orange-200/20 transition-all">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                    <p className="text-sm text-orange-600 mt-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {stat.change}
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-50">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Credibility Engine Explanation */}
      <Card className="glass-card border-orange-200/50">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-foreground text-lg">
            <Shield className="w-5 h-5 text-orange-600" />
            How Your Reviews Are Protected
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Murph uses a transparent credibility engine to weight reviews fairly. This protects you from unfair ratings while rewarding genuine feedback.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-100">
              <div className="flex items-center gap-2 mb-1">
                <Eye className="w-4 h-4 text-orange-600" />
                <span className="text-xs font-medium text-gray-700">Watch Ratio</span>
              </div>
              <p className="text-xs text-muted-foreground">45% weight</p>
            </div>
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-100">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="w-4 h-4 text-orange-600" />
                <span className="text-xs font-medium text-gray-700">Quiz Score</span>
              </div>
              <p className="text-xs text-muted-foreground">25% weight</p>
            </div>
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-100">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-orange-600" />
                <span className="text-xs font-medium text-gray-700">Revisits</span>
              </div>
              <p className="text-xs text-muted-foreground">15% weight</p>
            </div>
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-100">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="text-xs font-medium text-gray-700">Active Time</span>
              </div>
              <p className="text-xs text-muted-foreground">15% weight</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Review Insights Section */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Star className="w-5 h-5 text-orange-600" />
            Review Insights
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Reviews weighted by engagement score - higher engagement means more influence
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className={cn(
                "p-4 rounded-2xl border transition-all",
                review.credibility === "high"
                  ? "bg-gradient-to-br from-orange-50/80 to-white/80 border-orange-100/50"
                  : "bg-white/30 border-orange-100/30 opacity-60"
              )}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{review.student}</span>
                  {review.credibility === "high" ? (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-600">
                      Verified Learner
                    </span>
                  ) : (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100/80 text-muted-foreground flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Low weight
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < review.rating ? "text-orange-500 fill-current" : "text-gray-300"
                      )}
                    />
                  ))}
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-3">{review.comment}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="text-muted-foreground">{review.sessions} sessions</span>
                <span className="text-muted-foreground">{review.date}</span>
                {review.credibility === "high" && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100">
                    <Info className="w-3 h-3" />
                    Engagement: {Math.round(review.engagementScore * 100)}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
