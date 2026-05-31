"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/marketplace/ProductCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";

interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    unit: string;
    image?: string;
    profiles: { name: string };
}

export default function MarketplacePage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    useEffect(() => {
        setProducts([
            { id: '1', title: 'Fresh Tomatoes', price: 40, unit: 'kg', description: 'Organic farm fresh tomatoes', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60', profiles: { name: 'Rajesh' } },
            { id: '2', title: 'Organic Onions', price: 25, unit: 'kg', description: 'High quality pink onions', image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=800&auto=format&fit=crop&q=60', profiles: { name: 'Suresh' } },
            { id: '3', title: 'Green Chillies', price: 60, unit: 'kg', description: 'Spicy and fresh', image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=800&auto=format&fit=crop&q=60', profiles: { name: 'Amit' } },
            { id: '4', title: 'Potatoes', price: 20, unit: 'kg', description: 'Freshly harvested', image: 'https://images.unsplash.com/photo-1518977676601-b53f02bad675?w=800&auto=format&fit=crop&q=60', profiles: { name: 'Vikram' } }
        ]);
    }, []);

    const filteredProducts = products.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-8">
            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold">Marketplace</h1>
                <Link href="/marketplace/add">
                    <Button><Plus className="mr-2 h-4 w-4" /> Sell Produce</Button>
                </Link>
            </div>
            <div className="mb-6">
                <Input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-md" />
            </div>
            {loading ? (
                <p>Loading products...</p>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredProducts.map((product: any) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
            {!loading && filteredProducts.length === 0 && (
                <div className="text-center py-16">
                    <p className="text-gray-500 mb-4">No products found.</p>
                    <Link href="/marketplace/add"><Button>List Your First Product</Button></Link>
                </div>
            )}
        </div>
    );
}
