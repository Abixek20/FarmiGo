"use client";

import { useState, useEffect } from "react";
import { Sprout, BookOpen, Droplets, Bug, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GuideCard } from "@/components/guides/GuideCard";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function GuidesPage() {
    const [guides, setGuides] = useState<any[]>([
        { id: '1', title: 'Modern Rice Cultivation', category: 'Crop Guide', duration: '15 min read', difficulty: 'Beginner', description: 'Everything you need to know about starting your rice farm with modern techniques.', image: 'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=800&auto=format&fit=crop&q=60' },
        { id: '2', title: 'Pest Management in Wheat', category: 'Protection', duration: '10 min read', difficulty: 'Intermediate', description: 'Identifying and controling common pests that affect wheat crops during winter.', image: 'https://images.unsplash.com/photo-1542614471-001ccf90d99c?w=800&auto=format&fit=crop&q=60' },
        { id: '3', title: 'Drip Irrigation Setup', category: 'Irrigation', duration: '20 min read', difficulty: 'Advanced', description: 'Step-by-step assembly guide for a low-cost drip irrigation system for small farms.', image: 'https://images.unsplash.com/photo-1594488687126-043c8196fa40?w=800&auto=format&fit=crop&q=60' }
    ]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Data is now static
    }, []);

    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Master Your Harvest</h1>
                    <p className="text-gray-600">Step-by-step expert guidance tailored to your farming environment.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
                {loading ? (
                    <p>Loading guides...</p>
                ) : guides.length > 0 ? (
                    guides.map((item) => <GuideCard key={item.id} item={item} />)
                ) : (
                    <p className="text-gray-500 col-span-full text-center py-8">No guides available yet.</p>
                )}
            </div>

            <div className="bg-white rounded-xl border p-8 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-2xl font-bold">Quick Actions</h2>
                        <p className="text-gray-500">Personalized tools for your farming needs</p>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <Link href="/services/disease-detection">
                        <div className="bg-slate-50 rounded-lg p-6 flex gap-4 border border-slate-100 hover:border-green-200 transition cursor-pointer">
                            <div className="bg-green-600 rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                                <Droplets className="text-white w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">AI Disease Detection</h3>
                                <p className="text-sm text-gray-600 mb-3">Upload a photo of your crop to identify diseases and get treatment advice.</p>
                                <span className="text-green-700 font-bold text-sm flex items-center">
                                    Open Tool <ArrowRight className="w-3 h-3 ml-1" />
                                </span>
                            </div>
                        </div>
                    </Link>
                    <Link href="/services/fertilizer">
                        <div className="bg-slate-50 rounded-lg p-6 flex gap-4 border border-slate-100 hover:border-yellow-200 transition cursor-pointer">
                            <div className="bg-yellow-500 rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                                <Bug className="text-white w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Fertilizer Calculator</h3>
                                <p className="text-sm text-gray-600 mb-3">Get customized fertilizer recommendations based on your crop and soil type.</p>
                                <span className="text-green-700 font-bold text-sm flex items-center">
                                    Calculate Now <ArrowRight className="w-3 h-3 ml-1" />
                                </span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
