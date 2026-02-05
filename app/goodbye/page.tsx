"use client"

import { useEffect, useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { PageTransition } from "@/components/page-transition"
import { useUser } from "@/contexts/user-context"
import { Logo } from "@/components/logo"
import { Inter, DM_Sans } from "next/font/google"

const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400"], // Reduced weight for a non-bold look
})

function GoodbyeContent() {
    const router = useRouter()
    const { logout } = useUser()
    const searchParams = useSearchParams()
    const name = searchParams.get("name") || "user"
    const [opacity, setOpacity] = useState(0)
    const [bgOpacity, setBgOpacity] = useState(0)

    useEffect(() => {
        // Execute logout here so layout redirects don't conflict
        logout()

        // Very smooth fade in
        const fadeTimer = setTimeout(() => setOpacity(1), 800)

        // Start fading background to white slightly before redirect
        const bgFadeTimer = setTimeout(() => setBgOpacity(1), 3800)

        // Longer pause for a gradual, smoother exit
        const redirectTimer = setTimeout(() => {
            setOpacity(0)
            setTimeout(() => router.push("/"), 1200)
        }, 4800)

        return () => {
            clearTimeout(fadeTimer)
            clearTimeout(bgFadeTimer)
            clearTimeout(redirectTimer)
        }
    }, [router, logout])

    return (
        <main className="min-h-screen relative flex flex-col items-center justify-center bg-transparent overflow-hidden">
            {/* Fade to white overlay */}
            <div
                className="fixed inset-0 bg-white pointer-events-none transition-opacity duration-[1500ms] ease-in-out z-[-1]"
                style={{ opacity: bgOpacity }}
            />

            <div
                className="transition-all duration-1500 ease-in-out flex flex-col items-center"
                style={{
                    opacity,
                    transform: `translateY(${opacity === 1 ? '0' : '10px'})`,
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
                }}
            >
                <h1 className={`${dmSans.className} text-3xl md:text-5xl text-slate-900/90 tracking-tight text-center px-4 drop-shadow-sm font-normal`}>
                    goodbye <span className="text-cyan-600/80 capitalize">{name}</span>.
                </h1>
            </div>
        </main>
    )
}

export default function GoodbyePage() {
    return (
        <PageTransition>
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-transparent" />}>
                <GoodbyeContent />
            </Suspense>
        </PageTransition>
    )
}
