"use client";

import { useState, useEffect } from "react";
import { Filter, Tractor, Leaf, Droplets, Axe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RentalCard } from "@/components/rentals/RentalCard";

const CATEGORIES = [
    { label: "All Tools", value: "all", icon: Filter },
    { label: "Tractors", value: "Tractor", icon: Tractor },
    { label: "Seeders", value: "Seeder", icon: Leaf },
    { label: "Irrigation", value: "Irrigation", icon: Droplets },
    { label: "Harvesting", value: "Harvesting", icon: Axe },
];

export default function RentalsPage() {
    const [rentals, setRentals] = useState<any[]>([
        { id: '1', title: 'John Deere Tractor', category: 'Tractor', price: '₹2,500', unit: 'Day', location: 'Sanchi', image: 'https://images.unsplash.com/photo-1542614471-001ccf90d99c?w=800&auto=format&fit=crop&q=60' },
        { id: '2', title: 'Seed Drill Machine', category: 'Seeder', price: '₹1,200', unit: 'Day', location: 'Vidisha', image: 'https://images.unsplash.com/photo-1594488687126-043c8196fa40?w=800&auto=format&fit=crop&q=60' },
        { id: '3', title: 'Rotavator', category: 'Tractor', price: '₹1,500', unit: 'Day', location: 'Raisen', image: 'https://images.unsplash.com/photo-1574941801988-2d0f3f2fcaad?w=800&auto=format&fit=crop&q=60' }
    ]);
    const [loading, setLoading] = useState(false);
    const [activeCategory, setActiveCategory] = useState("all");

    useEffect(() => {
        // Data is now static
    }, []);

    const filtered = activeCategory === "all" ? rentals : rentals.filter(r => r.category === activeCategory);

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-800">
                    Tool Rental Marketplace
                </h1>
                <p className="text-muted-foreground mt-1">Find professional equipment for your seasonal needs.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                <aside className="w-full lg:w-64 space-y-8">
                    <div className="bg-white p-4 rounded-xl shadow-sm border">
                        <h3 className="font-bold mb-4">Categories</h3>
                        <div className="space-y-2">
                            {CATEGORIES.map((cat) => (
                                <Button
                                    key={cat.label}
                                    variant={activeCategory === cat.value ? "default" : "ghost"}
                                    className={`w-full justify-start ${activeCategory === cat.value ? "bg-green-700 hover:bg-green-800" : ""}`}
                                    onClick={() => setActiveCategory(cat.value)}
                                >
                                    <cat.icon className="w-4 h-4 mr-2" />
                                    {cat.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                </aside>

                <div className="flex-1 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {loading ? (
                        <p>Loading rentals...</p>
                    ) : filtered.length > 0 ? (
                        filtered.map((item) => <RentalCard key={item.id} item={item} />)
                    ) : (
                        <p className="text-gray-500 col-span-full text-center py-8">No rentals found in this category.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
