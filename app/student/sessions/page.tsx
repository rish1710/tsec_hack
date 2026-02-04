import Link from "next/link"
import { Play, Clock, Star, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const availableSessions = [
  {
    id: 1,
    title: "Advanced JavaScript Concepts",
    teacher: "Rahul Verma",
    rating: 4.9,
    pricePerMin: 6,
    topics: ["Closures", "Prototypes", "Async/Await"],
  },
  {
    id: 2,
    title: "Data Structures & Algorithms",
    teacher: "Sneha Gupta",
    rating: 4.8,
    pricePerMin: 7,
    topics: ["Arrays", "Trees", "Graphs"],
  },
  {
    id: 3,
    title: "UI/UX Design Principles",
    teacher: "Amit Kumar",
    rating: 4.7,
    pricePerMin: 5,
    topics: ["Typography", "Color Theory", "Layouts"],
  },
]

export default function SessionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Available Sessions</h1>
        <p className="text-muted-foreground">Browse and join live learning sessions</p>
      </div>

      <div className="space-y-4">
        {availableSessions.map((session) => (
          <Card key={session.id} className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg text-foreground">{session.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">with {session.teacher}</CardDescription>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">{session.rating}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {session.topics.map((topic) => (
                  <span key={topic} className="text-xs px-2 py-1 rounded-full bg-secondary/50 text-muted-foreground">
                    {topic}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Rs. {session.pricePerMin}/min</span>
                  </div>
                </div>
                <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/student/live" className="flex items-center gap-2">
                    <Play className="w-4 h-4" />
                    Join
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
