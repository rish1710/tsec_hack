"use client"

import { useState, useEffect } from "react"
import { Play, Pause } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface MockVideoPlayerProps {
    videoTitle: string
    instructor: string
    duration?: number  // Duration in seconds (default 10)
    onComplete: () => void
}

export function MockVideoPlayer({ videoTitle, instructor, duration = 10, onComplete }: MockVideoPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [hasStarted, setHasStarted] = useState(false)

    useEffect(() => {
        let interval: NodeJS.Timeout

        if (isPlaying && currentTime < duration) {
            interval = setInterval(() => {
                setCurrentTime((prev) => {
                    const newTime = prev + 0.1
                    if (newTime >= duration) {
                        setIsPlaying(false)
                        setTimeout(() => onComplete(), 500)  // Call onComplete after video ends
                        return duration
                    }
                    return newTime
                })
            }, 100)
        }

        return () => clearInterval(interval)
    }, [isPlaying, currentTime, duration, onComplete])

    const handlePlayPause = () => {
        setHasStarted(true)
        setIsPlaying(!isPlaying)
    }

    const progress = (currentTime / duration) * 100

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds)
        const secs = Math.floor((seconds - mins) * 60)
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    return (
        <Card className="bg-white border-slate-200 rounded-[24px]">
            <CardContent className="p-0">
                {/* Mock Video Display */}
                <div className="relative bg-slate-900 aspect-video rounded-t-[24px] flex items-center justify-center">
                    {/* Mock video content */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-slate-900 flex items-center justify-center">
                        <div className="text-center space-y-4 p-8">
                            <h3 className="text-2xl font-bold text-white">{videoTitle}</h3>
                            <p className="text-blue-200">with {instructor}</p>
                            {!hasStarted && (
                                <p className="text-sm text-slate-400">Click play to start the demo</p>
                            )}
                        </div>
                    </div>

                    {/* Play/Pause Overlay */}
                    {!isPlaying && currentTime < duration && (
                        <Button
                            onClick={handlePlayPause}
                            size="lg"
                            className="absolute z-10 w-20 h-20 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-2xl"
                        >
                            <Play className="w-10 h-10 ml-1" />
                        </Button>
                    )}

                    {/* Timer */}
                    <div className="absolute top-4 right-4 bg-black/70 px-3 py-1 rounded-full text-white text-sm font-mono">
                        {formatTime(currentTime)} / {formatTime(duration)}
                    </div>
                </div>

                {/* Controls */}
                <div className="p-6 space-y-4">
                    {/* Progress Bar */}
                    <div className="space-y-2">
                        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                            <div
                                className="bg-blue-500 h-full transition-all duration-100"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{Math.floor(progress)}% complete</span>
                            <span>{currentTime < duration ? 'Playing...' : 'Completed'}</span>
                        </div>
                    </div>

                    {/* Play/Pause Button */}
                    <Button
                        onClick={handlePlayPause}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                        disabled={currentTime >= duration}
                    >
                        {isPlaying ? (
                            <>
                                <Pause className="w-4 h-4 mr-2" />
                                Pause
                            </>
                        ) : currentTime >= duration ? (
                            'Video Complete'
                        ) : (
                            <>
                                <Play className="w-4 h-4 mr-2" />
                                {hasStarted ? 'Resume' : 'Start Demo'}
                            </>
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
