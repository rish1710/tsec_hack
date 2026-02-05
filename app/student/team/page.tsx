"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const team = [
    {
        name: "Rishit Mahesh",
        photo: "/rishit_mahesh.jpg"
    },
    {
        name: "Panav Jogi",
        photo: "/panav_jogi.jpg"
    },
    {
        name: "Omkar Haryan",
        photo: "/omkar_haryan.jpg"
    },
    {
        name: "Keith Fernandes",
        photo: "/keith_fernandez.jpg"
    }
]

export default function TeamPage() {
    return (
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Our Team</h1>
                <p className="text-gray-600 font-medium">The minds behind Murph</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {team.map((member, index) => (
                    <Card
                        key={index}
                        className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group"
                    >
                        <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-blue-100 group-hover:border-blue-300 transition-all group-hover:scale-105 duration-300">
                                <Image
                                    src={member.photo}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                {member.name}
                            </h3>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
