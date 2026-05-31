"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ShoppingCart, Sprout, Sun, CloudRain, Droplets, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function DashboardPage() {
    const profile = { name: "Farmer", location: "Sanchi", farm_size: "2 Acres", role: "Farmer", crops: ["Rice", "Wheat"] };
    const [products, setProducts] = useState<any[]>([]);

    useEffect(() => {
        // Static data instead of fetch
        setProducts([
            { id: '1', title: 'Fresh Tomatoes', price: 40, unit: 'kg', description: 'Organic farm fresh tomatoes', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60' },
            { id: '2', title: 'Organic Onions', price: 25, unit: 'kg', description: 'High quality pink onions', image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=800&auto=format&fit=crop&q=60' },
            { id: '3', title: 'Green Chillies', price: 60, unit: 'kg', description: 'Spicy and fresh', image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=800&auto=format&fit=crop&q=60' }
        ]);
    }, []);

    const userName = profile.name;
    const farmInfo = `${profile.location} • ${profile.farm_size}`;

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Welcome back, {userName}!</h1>
                    <p className="text-gray-500">{farmInfo}</p>
                </div>
                <div className="flex gap-4">
                    <Link href="/weather">
                        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg flex items-center shadow-sm hover:bg-blue-100 transition cursor-pointer">
                            <Sun className="w-5 h-5 mr-2 text-yellow-500" />
                            <div>
                                <p className="text-xs font-bold text-blue-900">WEATHER</p>
                                <p className="font-medium">Check Forecast</p>
                            </div>
                        </div>
                    </Link>
                    <Link href="/services/disease-detection">
                        <div className="bg-green-700 text-white px-4 py-2 rounded-lg flex items-center shadow-sm hover:bg-green-800 transition cursor-pointer">
                            <Sprout className="w-5 h-5 mr-2" />
                            <div>
                                <p className="text-xs font-bold text-green-100">AI TOOLS</p>
                                <p className="font-medium">Detect Disease</p>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-8">
                <Card className="lg:col-span-2 shadow-sm border-0">
                    <CardHeader className="pb-2">
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-xl flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-600" /> Quick Actions
                            </CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="grid sm:grid-cols-2 gap-4">
                        <Link href="/marketplace/add">
                            <div className="flex items-center p-4 bg-white rounded-xl border hover:border-green-200 transition cursor-pointer shadow-sm">
                                <div className="bg-green-100 p-2 rounded-full mr-4">
                                    <ShoppingCart className="text-green-600 w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Sell Produce</h4>
                                    <p className="text-xs text-gray-500">List on marketplace</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/services/fertilizer">
                            <div className="flex items-center p-4 bg-white rounded-xl border hover:border-green-200 transition cursor-pointer shadow-sm">
                                <div className="bg-orange-100 p-2 rounded-full mr-4">
                                    <Sprout className="text-orange-600 w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Fertilizer Calculator</h4>
                                    <p className="text-xs text-gray-500">Get recommendations</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/community">
                            <div className="flex items-center p-4 bg-white rounded-xl border hover:border-green-200 transition cursor-pointer shadow-sm">
                                <div className="bg-blue-100 p-2 rounded-full mr-4">
                                    <CloudRain className="text-blue-600 w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Community</h4>
                                    <p className="text-xs text-gray-500">Ask questions, share tips</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/services/prices">
                            <div className="flex items-center p-4 bg-white rounded-xl border hover:border-green-200 transition cursor-pointer shadow-sm">
                                <div className="bg-purple-100 p-2 rounded-full mr-4">
                                    <Droplets className="text-purple-600 w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Market Prices</h4>
                                    <p className="text-xs text-gray-500">Check daily mandi rates</p>
                                </div>
                            </div>
                        </Link>
                    </CardContent>
                </Card>

                <Card className="bg-[#3e2c22] text-white shadow-lg border-0 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full pointer-events-none"></div>
                    <CardHeader>
                        <CardTitle className="text-lg">Your Farm at a Glance</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col justify-between h-[200px]">
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Role</span>
                                <span className="capitalize">{profile?.role || "farmer"}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Crops</span>
                                <span>{profile?.crops?.join(", ") || "Not set"}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Farm Size</span>
                                <span>{profile?.farm_size || "Not set"}</span>
                            </div>
                        </div>
                        <Link href="/contracts">
                            <Button className="w-full bg-white/10 hover:bg-white/20 border-0">
                                View Contracts <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>

            <div className="mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5 text-green-700" /> Recent Marketplace Items
                    </h2>
                    <Link href="/marketplace" className="text-sm font-bold text-green-700 hover:underline">View all</Link>
                </div>
                {products.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map((item: any) => (
                            <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
                                {item.image && (
                                    <div className="relative h-48 w-full">
                                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                                    </div>
                                )}
                                <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-lg">{item.title}</h3>
                                        <span className="font-bold text-green-700">₹{item.price}/{item.unit}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">{item.description}</p>
                                    <Link href="/marketplace">
                                        <Button className="w-full bg-green-700 hover:bg-green-800">View in Marketplace</Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card className="p-8 text-center text-gray-400 border-dashed border-2">
                        <p className="mb-4">No products listed yet.</p>
                        <Link href="/marketplace/add">
                            <Button>List Your First Product</Button>
                        </Link>
                    </Card>
                )}
            </div>
        </div>
    );
}
