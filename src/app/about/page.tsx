import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Leaf, Users, ShieldCheck, TrendingUp, Tractor, BookOpen } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
            <header className="flex h-16 items-center justify-between border-b px-6 lg:px-12 bg-white">
                <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-green-700">
                    <Leaf className="h-6 w-6" /> Farmigo
                </Link>
                <Link href="/">
                    <Button variant="ghost"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Home</Button>
                </Link>
            </header>

            <main className="container mx-auto px-6 py-16 max-w-4xl">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-6">About Farmigo</h1>
                <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                    Farmigo is an all-in-one farming assistant built to empower small and medium farmers with modern tools.
                    From selling produce directly to buyers, detecting crop diseases with AI, checking live market prices,
                    to connecting with a community of fellow growers — Farmigo puts everything in one place.
                </p>

                <div className="grid gap-8 md:grid-cols-2">
                    {[
                        { icon: TrendingUp, title: "Direct Marketplace", desc: "Sell and buy produce without middlemen." },
                        { icon: ShieldCheck, title: "AI Disease Detection", desc: "Snap a photo to detect crop diseases." },
                        { icon: Users, title: "Community Forum", desc: "Share knowledge and get answers from experts." },
                        { icon: Tractor, title: "Tool Rentals", desc: "Find and rent farming equipment nearby." },
                        { icon: BookOpen, title: "Farming Guides", desc: "Step-by-step guides for every crop and season." },
                        { icon: Leaf, title: "Contract Farming", desc: "Secure guaranteed buyers for your produce." },
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 p-6 rounded-xl bg-white border shadow-sm">
                            <div className="h-12 w-12 flex items-center justify-center rounded-lg bg-green-100 shrink-0">
                                <item.icon className="h-6 w-6 text-green-700" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                                <p className="text-gray-500 text-sm">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link href="/dashboard">
                        <Button size="lg" className="rounded-full px-8 bg-green-700 hover:bg-green-800">
                            Join Farmigo Today
                        </Button>
                    </Link>
                </div>
            </main>
        </div>
    );
}
