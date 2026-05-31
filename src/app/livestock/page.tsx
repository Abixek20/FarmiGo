"use client";

import { useState, useEffect } from "react";
import { Filter, Stethoscope, ShoppingBag, Beef } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LivestockCard } from "@/components/livestock/LivestockCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import NextImage from "next/image";

const VETS = [
    { id: "1", name: "Dr. Sarah Henderson", specialty: "Large Animal Specialist", distance: "4.2 miles away", rating: 124, image: "https://randomuser.me/api/portraits/women/68.jpg", tags: ["Cattle", "Equine", "Emergency 24/7"] },
    { id: "2", name: "Central Rural Clinic", specialty: "Multi-Doctor Practice", distance: "8.9 miles away", rating: 89, image: "https://randomuser.me/api/portraits/men/32.jpg", tags: ["All Livestock", "Vaccinations", "Surgery"] }
];

export default function LivestockPage() {
    const [livestock, setLivestock] = useState<any[]>([
        { id: '1', title: 'Healthy Holstein Cow', category: 'Cattle', price: '₹45,000', age: '3 Years', weight: '450 kg', description: 'High milk yielding Holstein cow, well maintained.', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop&q=60' },
        { id: '2', title: 'Local Breed Goats', category: 'Goat', price: '₹8,000each', age: '1 Year', weight: '25 kg', description: 'Healthy local breed goats for sale.', image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=800&auto=format&fit=crop&q=60' },
        { id: '3', title: 'Murrah Buffalo', category: 'Buffalo', price: '₹85,000', age: '4 Years', weight: '600 kg', description: 'High quality Murrah buffalo from Haryana.', image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=800&auto=format&fit=crop&q=60' }
    ]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Data is now static
    }, []);

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Livestock & Veterinary Hub</h1>
                <Tabs defaultValue="buy-sell" className="w-full">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                        <TabsList>
                            <TabsTrigger value="buy-sell">Buy / Sell</TabsTrigger>
                            <TabsTrigger value="vet-services">Vet Services</TabsTrigger>
                            <TabsTrigger value="supplements">Supplements & Feed</TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value="buy-sell" className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold">Available Livestock</h2>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {loading ? <p>Loading livestock...</p> : livestock.map((item) => (
                                <LivestockCard key={item.id} item={item} />
                            ))}
                        </div>
                        {!loading && livestock.length === 0 && <p className="text-gray-500 text-center py-8">No livestock listings yet.</p>}
                    </TabsContent>

                    <TabsContent value="vet-services" className="space-y-6">
                        <h2 className="text-xl font-bold">Local Veterinary Directory</h2>
                        <div className="space-y-4">
                            {VETS.map(vet => (
                                <Card key={vet.id}>
                                    <CardContent className="p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                                        <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0">
                                            <NextImage src={vet.image} alt={vet.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1 text-center sm:text-left">
                                            <h3 className="font-bold text-lg">{vet.name}</h3>
                                            <p className="text-muted-foreground text-sm mb-2">{vet.specialty} • {vet.distance}</p>
                                            <div className="flex flex-wrap gap-2 justify-center sm:justify-start mb-4">
                                                {vet.tags.map(tag => (
                                                    <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <Button className="bg-green-700 hover:bg-green-800">Contact Vet</Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="supplements">
                        <div className="text-center py-20 bg-white rounded-lg border border-dashed">
                            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900">Supplement Store Coming Soon</h3>
                            <p className="text-gray-500">We are partnering with top suppliers to bring you the best feed.</p>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
