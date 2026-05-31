"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AddProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        unit: "kg",
        quantity: "",
        category: "Vegetables",
        image: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Local mock success
        setTimeout(() => {
            router.push("/marketplace");
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="mx-auto max-w-2xl p-8">
            <h1 className="mb-8 text-3xl font-bold">List Your Produce</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="mb-2 block text-sm font-medium">Title</label>
                    <Input
                        name="title"
                        placeholder="e.g. Fresh Tomatoes"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">Description</label>
                    <textarea
                        name="description"
                        className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        placeholder="Describe your produce..."
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium">Price (₹)</label>
                        <Input
                            name="price"
                            type="number"
                            placeholder="e.g. 40"
                            value={formData.price}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium">Unit</label>
                        <select
                            name="unit"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={formData.unit}
                            onChange={handleChange}
                        >
                            <option value="kg">kg</option>
                            <option value="ton">ton</option>
                            <option value="piece">piece</option>
                            <option value="dozen">dozen</option>
                        </select>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium">Quantity Available</label>
                        <Input
                            name="quantity"
                            type="number"
                            placeholder="e.g. 100"
                            value={formData.quantity}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium">Category</label>
                        <select
                            name="category"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            <option value="Vegetables">Vegetables</option>
                            <option value="Fruits">Fruits</option>
                            <option value="Grains">Grains</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">Image URL</label>
                    <Input
                        name="image"
                        placeholder="https://..."
                        value={formData.image}
                        onChange={handleChange}
                    />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Listing..." : "List Product"}
                </Button>
            </form>
        </div>
    );
}
