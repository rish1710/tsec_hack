"use client"

import React, { useState, useRef, useEffect } from "react"
import { DollarSign, Users, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalyticsPoint {
    timestamp_second: number
    retention_percentage: number
    active_viewers: number
    revenue_realized_percentage: number
    revenue_projected_percentage: number
}

interface AnalyticsTimelineProps {
    data: AnalyticsPoint[]
    summaryText: string
    videoTitle?: string
}

export function AnalyticsTimeline({ data, summaryText, videoTitle = "Unknown Video" }: AnalyticsTimelineProps) {
    const [hoverIndex, setHoverIndex] = useState<number | null>(null)
    const [selectedIndex, setSelectedIndex] = useState(data && data.length > 0 ? data.length - 1 : 0)
    const [activeMetric, setActiveMetric] = useState<'retention' | 'revenue'>('retention')

    if (!data || data.length === 0) return <div className="p-4 text-center text-slate-400">No analytics data available</div>

    const width = 100
    const height = 100
    const maxVal = 100
    const duration = data[data.length - 1].timestamp_second

    // Helper to map data to SVG coordinates
    const getX = (t: number) => (t / duration) * width
    const getY = (val: number) => height - (val / maxVal) * height

    // Generate Path Data
    const getPathData = (metric: 'retention' | 'revenue') => {
        return data.map((d, i) => {
            const val = metric === 'retention' ? d.retention_percentage : d.revenue_realized_percentage
            return `${i === 0 ? 'M' : 'L'} ${getX(d.timestamp_second)} ${getY(val)}`
        }).join(" ")
    }

    const currentPathData = getPathData(activeMetric)
    const areaPath = `${currentPathData} L ${width} ${height} L 0 ${height} Z`

    const activeIndex = hoverIndex !== null ? hoverIndex : selectedIndex
    const activeData = data[activeIndex] || data[data.length - 1]

    const handleGraphMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const percent = Math.min(Math.max(x / rect.width, 0), 1)

        const targetTime = percent * duration
        let closestIndex = 0
        let minDiff = Infinity

        data.forEach((d, i) => {
            const diff = Math.abs(d.timestamp_second - targetTime)
            if (diff < minDiff) {
                minDiff = diff
                closestIndex = i
            }
        })

        setHoverIndex(closestIndex)
    }

    const handleGraphMouseLeave = () => {
        setHoverIndex(null)
    }

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const idx = parseInt(e.target.value)
        setSelectedIndex(idx)
        setHoverIndex(null)
    }

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60)
        const s = Math.floor(seconds % 60)
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    }

    return (
        <div className="space-y-6">
            {/* Mock Video Player */}
            <div className="relative w-full aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center">
                    <p className="text-slate-500 font-bold text-4xl opacity-20 uppercase tracking-widest select-none text-center px-4">
                        {videoTitle}
                    </p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 shadow-2xl">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="flex justify-between text-white text-xs font-mono mb-2">
                        <span>{formatTime(activeData.timestamp_second)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max={data.length - 1}
                        value={activeIndex}
                        onChange={handleSliderChange}
                        className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
                    />
                </div>
            </div>

            {/* Metric Toggle & Stats */}
            <div className="grid grid-cols-2 gap-4">
                <div
                    onClick={() => setActiveMetric('retention')}
                    className={cn(
                        "p-4 rounded-2xl border transition-all duration-300 cursor-pointer group hover:scale-[1.02] active:scale-[0.98]",
                        activeMetric === 'retention'
                            ? "bg-slate-50 border-blue-200 shadow-md ring-1 ring-blue-500/20"
                            : "bg-white border-slate-100 hover:border-blue-100 opacity-60 hover:opacity-100"
                    )}
                >
                    <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-1 group-hover:text-blue-400 transition-colors">
                        retention
                    </p>
                    <p className={cn("text-2xl font-black transition-colors", activeMetric === 'retention' ? "text-blue-600" : "text-slate-900")}>
                        {activeData.retention_percentage}%
                    </p>
                </div>

                <div
                    onClick={() => setActiveMetric('revenue')}
                    className={cn(
                        "p-4 rounded-2xl border transition-all duration-300 cursor-pointer group hover:scale-[1.02] active:scale-[0.98]",
                        activeMetric === 'revenue'
                            ? "bg-slate-50 border-emerald-200 shadow-md ring-1 ring-emerald-500/20"
                            : "bg-white border-slate-100 hover:border-emerald-100 opacity-60 hover:opacity-100"
                    )}
                >
                    <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-1 group-hover:text-emerald-500 transition-colors">
                        revenue realized
                    </p>
                    <p className={cn("text-2xl font-black transition-colors", activeMetric === 'revenue' ? "text-emerald-500" : "text-slate-900")}>
                        {activeData.revenue_realized_percentage}%
                        <span className="text-xs font-normal text-slate-400 ml-1">
                            (of {activeData.revenue_projected_percentage}%)
                        </span>
                    </p>
                </div>
            </div>

            {/* Graph Area */}
            <div className="relative h-48 w-full group rounded-2xl bg-white border border-slate-100 overflow-hidden cursor-crosshair shadow-inner"
                onMouseMove={handleGraphMouseMove}
                onMouseLeave={handleGraphMouseLeave}
            >
                <div className="absolute top-3 left-4 text-[10px] font-bold uppercase tracking-widest z-10 pointer-events-none transition-colors duration-300"
                    style={{ color: activeMetric === 'retention' ? '#3b82f6' : '#10b981' }}
                >
                    {activeMetric === 'retention' ? 'retention integrity map' : 'revenue: actual vs projected'}
                </div>

                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" preserveAspectRatio="none">
                    <line x1="0" y1="25" x2="100" y2="25" stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="2" />
                    <line x1="0" y1="50" x2="100" y2="50" stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="2" />
                    <line x1="0" y1="75" x2="100" y2="75" stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="2" />

                    <defs>
                        <linearGradient id="gradient-retention" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="gradient-revenue" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* REVENUE MODE: Show both projected (dashed) and actual (solid) */}
                    {activeMetric === 'revenue' ? (
                        <>
                            {/* Projected Revenue - Perfect U curve (dashed) */}
                            <path
                                d={data.map((d, i) =>
                                    `${i === 0 ? 'M' : 'L'} ${getX(d.timestamp_second)} ${getY(d.revenue_projected_percentage)}`
                                ).join(" ")}
                                fill="none"
                                stroke="#10b981"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                                strokeDasharray="4 2"
                                opacity="0.4"
                            />
                            {/* Actual Revenue - Influenced by retention (solid) */}
                            <path
                                d={currentPathData}
                                fill="url(#gradient-revenue)"
                                opacity="0.15"
                            />
                            <path
                                d={currentPathData}
                                fill="none"
                                stroke="#10b981"
                                strokeWidth="2"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                                className="transition-all duration-500 ease-in-out"
                            />
                        </>
                    ) : (
                        <>
                            {/* RETENTION MODE */}
                            <path
                                d={areaPath}
                                fill="url(#gradient-retention)"
                                className="transition-all duration-500 ease-in-out"
                            />
                            <path
                                d={currentPathData}
                                fill="none"
                                stroke="#3b82f6"
                                strokeWidth="2"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                                className="transition-all duration-500 ease-in-out"
                            />
                        </>
                    )}

                    {(hoverIndex !== null || selectedIndex !== null) && (
                        <g>
                            <line
                                x1={getX(activeData.timestamp_second)}
                                y1="0"
                                x2={getX(activeData.timestamp_second)}
                                y2="100"
                                stroke="#0f172a"
                                strokeWidth="0.5"
                                vectorEffect="non-scaling-stroke"
                                strokeDasharray="2"
                            />
                            {/* Interactive Tooltip Dot */}
                            {/* We can't easily use HTML div here because we are inside SVG, need to use <circle> or overlay */}
                        </g>
                    )}
                </svg>

                {(hoverIndex !== null || selectedIndex !== null) && (
                    <div
                        className="absolute w-3 h-3 rounded-full border-2 border-white shadow-md pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-all duration-75 ease-out"
                        style={{
                            left: `${(activeData.timestamp_second / duration) * 100}%`,
                            top: `${getY(activeMetric === 'retention' ? activeData.retention_percentage : activeData.revenue_realized_percentage) / height * 100}%`,
                            backgroundColor: activeMetric === 'retention' ? '#2563eb' : '#059669'
                        }}
                    />
                )}
            </div>

            <div className={cn(
                "flex items-start gap-3 p-4 rounded-xl border transition-colors duration-500",
                activeMetric === 'retention' ? "bg-blue-50/50 border-blue-500/10" : "bg-emerald-50/50 border-emerald-500/10"
            )}>
                <AlertCircle className={cn("w-5 h-5 shrink-0 transition-colors duration-500", activeMetric === 'retention' ? "text-blue-600" : "text-emerald-500")} />
                <p className="text-sm font-medium text-slate-700 leading-relaxed">
                    {summaryText}
                </p>
            </div>
        </div>
    )
}
