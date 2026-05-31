
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Sprout, Ruler, Beaker } from "lucide-react";

export default function FertilizerPage() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [formData, setFormData] = useState({
        crop: "Wheat",
        soil: "Loamy",
        landSize: "",
        n: "",
        p: "",
        k: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);

        // Local mock calculation
        setTimeout(() => {
            setResult({
                crop: formData.crop,
                soil: formData.soil,
                recommendedFertilizer: "Urea + DAP",
                quantity: `${Number(formData.landSize) * 50} kg`,
                advice: "Apply in two splits: 50% at sowing and 50% after 3 weeks. Ensure proper irrigation."
            });
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="mb-2 text-3xl font-bold">Fertilizer Calculator</h1>
            <p className="mb-8 text-gray-500">Get tailored fertilizer recommendations for your farm.</p>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardContent className="p-6">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium">Select Crop</label>
                                <div className="flex items-center gap-2 border rounded-md px-3 bg-white">
                                    <Sprout className="h-4 w-4 text-green-600" />
                                    <select
                                        name="crop"
                                        className="flex h-10 w-full bg-transparent text-sm outline-none"
                                        value={formData.crop}
                                        onChange={handleChange}
                                    >
                                        <option value="Wheat">Wheat</option>
                                        <option value="Rice">Rice</option>
                                        <option value="Corn">Corn</option>
                                        <option value="Potato">Potato</option>
                                        <option value="Sugarcane">Sugarcane</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">Soil Type</label>
                                <div className="flex items-center gap-2 border rounded-md px-3 bg-white">
                                    <Beaker className="h-4 w-4 text-brown-600" />
                                    <select
                                        name="soil"
                                        className="flex h-10 w-full bg-transparent text-sm outline-none"
                                        value={formData.soil}
                                        onChange={handleChange}
                                    >
                                        <option value="Clay">Clay</option>
                                        <option value="Sandy">Sandy</option>
                                        <option value="Loamy">Loamy</option>
                                        <option value="Silt">Silt</option>
                                        <option value="Peaty">Peaty</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">Land Size (Acres)</label>
                                <div className="flex items-center gap-2 border rounded-md px-3 bg-white">
                                    <Ruler className="h-4 w-4 text-blue-600" />
                                    <Input
                                        name="landSize"
                                        type="number"
                                        placeholder="e.g. 5"
                                        className="border-0 focus-visible:ring-0 px-0"
                                        value={formData.landSize}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading ? "Calculating..." : "Get Recommendation"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <div>
                    {result ? (
                        <Card className="bg-green-50 border-green-200">
                            <CardContent className="p-6 space-y-4">
                                <h2 className="text-xl font-bold text-green-900">Recommendation</h2>
                                <div className="space-y-2">
                                    <div className="flex justify-between border-b border-green-200 pb-2">
                                        <span className="text-gray-600">Crop</span>
                                        <span className="font-medium">{result.crop}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-green-200 pb-2">
                                        <span className="text-gray-600">Soil</span>
                                        <span className="font-medium">{result.soil}</span>
                                    </div>
                                    <div className="pt-2">
                                        <span className="block text-gray-600 mb-1">Recommended Fertilizer</span>
                                        <span className="text-lg font-bold text-green-700">{result.recommendedFertilizer}</span>
                                    </div>
                                    <div>
                                        <span className="block text-gray-600 mb-1">Quantity</span>
                                        <span className="text-lg font-bold">{result.quantity}</span>
                                    </div>
                                    <div className="bg-white p-3 rounded-md border border-green-100 mt-4">
                                        <p className="text-sm text-green-800 italic">" {result.advice} "</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed p-8 text-center text-gray-400">
                            <div>
                                <Sprout className="mx-auto h-12 w-12 opacity-20" />
                                <p className="mt-2">Enter farm details to see recommendations</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
