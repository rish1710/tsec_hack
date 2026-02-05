import Link from "next/link"
import { HelpCircle, Mail, Users } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 mt-auto">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* FAQ */}
                    <Link
                        href="/student/faq"
                        className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                                <HelpCircle className="w-5 h-5 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900">FAQ</h3>
                        </div>
                        <p className="text-sm text-gray-600">Common questions about Murph</p>
                    </Link>

                    {/* Contact Us */}
                    <Link
                        href="/student/contact"
                        className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                                <Mail className="w-5 h-5 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900">Contact Us</h3>
                        </div>
                        <p className="text-sm text-gray-600">Get in touch with our team</p>
                    </Link>

                    {/* Our Team */}
                    <Link
                        href="/student/team"
                        className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                                <Users className="w-5 h-5 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900">Our Team</h3>
                        </div>
                        <p className="text-sm text-gray-600">Meet the people behind Murph</p>
                    </Link>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                    <p className="text-sm text-gray-500">© 2026 Murph. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
