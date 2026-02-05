"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Contact Us</h1>
                <p className="text-gray-600 font-medium">We'd love to hear from you</p>
            </div>

            <Card className="bg-white border-slate-200">
                <CardHeader>
                    <CardTitle className="text-slate-900">Get in Touch</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-4 p-6 bg-blue-50 rounded-xl">
                        <div className="p-3 bg-white rounded-full">
                            <Mail className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 font-medium mb-1">Email Us</p>
                            <p className="text-lg font-bold text-slate-900">support@murph.app</p>
                        </div>
                    </div>

                    <button
                        onClick={() => alert("Contact form integration coming soon!")}
                        className="w-full py-4 px-6 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl transition-colors"
                    >
                        Send us a Message
                    </button>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <p className="text-sm text-gray-600 text-center">
                            <span className="font-bold text-slate-900">Note:</span> Full contact form integration coming soon!
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
