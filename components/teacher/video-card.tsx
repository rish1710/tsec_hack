"use client"

import { Play, Clock, Eye, BarChart2 } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface VideoProps {
    id: string
    title: string
    duration_seconds: number
    views: number
    avg_retention: number
    is_published: boolean
    onClick: () => void
    isSelected?: boolean
}

export function VideoCard({ id, title, duration_seconds, views, avg_retention, is_published, onClick, isSelected }: VideoProps) {
    const durationMin = Math.floor(duration_seconds / 60)
    const durationSec = duration_seconds % 60

    return (
        <Card
            onClick={onClick}
            className={cn(
                "cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                isSelected
                    ? "border-blue-500 ring-2 ring-blue-500/20 shadow-md bg-blue-50/50"
                    : "border-blue-500/10 hover:border-blue-500/30 bg-white/60"
            )}
        >
            {/* Thumbnail Placeholder */}
            <div className="aspect-video bg-gradient-to-br from-blue-950 to-slate-900 relative group">
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                    <Play className="w-8 h-8 text-white fill-white" />
                </div>
                <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-0.5 rounded text-[10px] font-bold text-white flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {durationMin}:{durationSec.toString().padStart(2, '0')}
                </div>
            </div>

            <CardContent className="p-4">
                <h3 className="font-bold text-slate-900 text-sm line-clamp-2 leading-tight mb-2 h-10">
                    {title}
                </h3>

                <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-blue-500/70" />
                        {views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                        <BarChart2 className="w-3.5 h-3.5 text-emerald-500/70" />
                        {(avg_retention * 100).toFixed(0)}% ret.
                    </span>
                </div>
            </CardContent>
        </Card>
    )
}
