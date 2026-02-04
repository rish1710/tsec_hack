import { Clock, Calendar, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const sessionHistory = [
  {
    id: 1,
    title: "React Fundamentals",
    teacher: "Arjun Patel",
    date: "Feb 3, 2026",
    duration: 45,
    cost: 225,
  },
  {
    id: 2,
    title: "CSS Grid Mastery",
    teacher: "Priya Sharma",
    date: "Feb 1, 2026",
    duration: 30,
    cost: 150,
  },
  {
    id: 3,
    title: "Node.js Basics",
    teacher: "Rahul Verma",
    date: "Jan 30, 2026",
    duration: 60,
    cost: 360,
  },
  {
    id: 4,
    title: "TypeScript Introduction",
    teacher: "Sneha Gupta",
    date: "Jan 28, 2026",
    duration: 40,
    cost: 280,
  },
]

export default function HistoryPage() {
  const totalSpent = sessionHistory.reduce((acc, s) => acc + s.cost, 0)
  const totalMinutes = sessionHistory.reduce((acc, s) => acc + s.duration, 0)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Learning History</h1>
        <p className="text-muted-foreground">Review your past learning sessions</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="glass-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalMinutes}</p>
                <p className="text-sm text-muted-foreground">Total Minutes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50">
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">Rs. {totalSpent}</p>
                <p className="text-sm text-muted-foreground">Total Spent</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Session List */}
      <div className="space-y-4">
        {sessionHistory.map((session) => (
          <Card key={session.id} className="glass-card hover:shadow-lg hover:shadow-orange-200/20 transition-all">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base text-foreground">{session.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">with {session.teacher}</CardDescription>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{session.date}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{session.duration} min</span>
                </div>
                <span className="font-medium text-primary">Rs. {session.cost}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
