
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp, TrendingDown, ArrowRight } from "lucide-react";

interface PriceData {
    id: string;
    commodity: string;
    variety: string;
    market: string;
    min_price: number;
    max_price: number;
    modal_price: number;
    date: string;
}

export default function PricesPage() {
    const [prices, setPrices] = useState<PriceData[]>([
        { id: '1', commodity: 'Tomato', variety: 'Hybrid', market: 'Sanchi Mandi', min_price: 3500, max_price: 4500, modal_price: 4000, date: '2024-03-24' },
        { id: '2', commodity: 'Potato', variety: 'Local', market: 'Sanchi Mandi', min_price: 1800, max_price: 2200, modal_price: 2000, date: '2024-03-24' },
        { id: '3', commodity: 'Onion', variety: 'Pink', market: 'Indore Mandi', min_price: 2200, max_price: 2800, modal_price: 2500, date: '2024-03-24' },
        { id: '4', commodity: 'Wheat', variety: 'Sarbati', market: 'Bhopal Mandi', min_price: 2400, max_price: 3200, modal_price: 2800, date: '2024-03-24' }
    ]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    useEffect(() => {
        // Data is now static
    }, []);

    const filteredPrices = prices.filter((item) =>
        item.commodity.toLowerCase().includes(search.toLowerCase()) ||
        item.market.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Mandi Prices</h1>
                    <p className="text-gray-500 mt-1">Real-time daily market rates (₹/quintal)</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        placeholder="Search crop or market..."
                        className="pl-9"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid gap-6">
                {/* Stats Cards Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm font-medium text-green-800">Top Gainer</p>
                                    <h3 className="text-2xl font-bold mt-2">Tomato</h3>
                                    <p className="text-sm text-green-600 flex items-center mt-1">
                                        <TrendingUp className="h-3 w-3 mr-1" /> +12% today
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm font-medium text-red-800">Top Loser</p>
                                    <h3 className="text-2xl font-bold mt-2">Potato</h3>
                                    <p className="text-sm text-red-600 flex items-center mt-1">
                                        <TrendingDown className="h-3 w-3 mr-1" /> -5% today
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-white border-dashed border-2">
                        <CardContent className="p-6 flex items-center justify-center h-full cursor-pointer hover:bg-gray-50 transition">
                            <div className="text-center">
                                <p className="font-medium text-gray-600">View Historical Trends</p>
                                <p className="text-xs text-blue-600 mt-1 flex items-center justify-center">
                                    Analyze <ArrowRight className="h-3 w-3 ml-1" />
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Data Table */}
                <Card className="overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-4 font-bold">Commodity</th>
                                    <th className="px-6 py-4 font-bold">Variety</th>
                                    <th className="px-6 py-4 font-bold">Market</th>
                                    <th className="px-6 py-4 font-bold text-right">Min Price</th>
                                    <th className="px-6 py-4 font-bold text-right">Max Price</th>
                                    <th className="px-6 py-4 font-bold text-right">Modal Price</th>
                                    <th className="px-6 py-4 font-bold text-right">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                                            Loading prices...
                                        </td>
                                    </tr>
                                ) : filteredPrices.length > 0 ? (
                                    filteredPrices.map((item) => (
                                        <tr key={item.id} className="bg-white border-b hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 font-medium text-gray-900">
                                                {item.commodity}
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">{item.variety}</td>
                                            <td className="px-6 py-4 font-medium text-gray-700">
                                                {item.market}
                                            </td>
                                            <td className="px-6 py-4 text-right">₹{item.min_price}</td>
                                            <td className="px-6 py-4 text-right">₹{item.max_price}</td>
                                            <td className="px-6 py-4 text-right font-bold text-green-700">
                                                ₹{item.modal_price}
                                            </td>
                                            <td className="px-6 py-4 text-right text-gray-500">
                                                {item.date}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                                            No data found matching your search.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
}
