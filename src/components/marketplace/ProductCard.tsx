import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function ProductCard({ product }: { product: any }) {
    return (
        <Card className="overflow-hidden hover:shadow-md transition-shadow">
            {product.image && (
                <div className="relative h-48 w-full">
                    <Image src={product.image} alt={product.title} fill className="object-cover" />
                </div>
            )}
            <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-1">{product.title}</h3>
                <p className="text-sm text-gray-500 mb-2 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center mb-3">
                    <span className="text-green-700 font-bold text-lg">₹{product.price}/{product.unit}</span>
                    <span className="text-xs text-gray-400">{product.quantity} {product.unit} available</span>
                </div>
                <p className="text-xs text-gray-500 mb-3">by {product.profiles?.name || "Seller"}</p>
                <Button className="w-full bg-green-700 hover:bg-green-800" size="sm">Contact Seller</Button>
            </CardContent>
        </Card>
    );
}
