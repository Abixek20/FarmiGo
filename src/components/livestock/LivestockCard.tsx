import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ShieldCheck, ChevronRight } from "lucide-react";
import Image from "next/image";

interface LivestockItem {
    id: string;
    title: string;
    breed: string; // e.g., "Premium" tag in UI, or just breed name
    age: string;
    price: number;
    image: string;
    verified: boolean; // "Full health record" / "Vaccinated"
    health_status: string;
    is_premium?: boolean;
}

export function LivestockCard({ item }: { item: LivestockItem }) {
    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 w-full">
                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                />
                {item.is_premium && (
                    <Badge className="absolute top-2 right-2 bg-blue-100 text-blue-700 hover:bg-blue-200 border-0">
                        PREMIUM
                    </Badge>
                )}
            </div>

            <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>

                <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {item.age}
                    </div>
                    <div className="flex items-center text-green-700">
                        <ShieldCheck className="w-4 h-4 mr-2" />
                        {item.health_status}
                    </div>
                </div>
            </CardContent>

            <CardFooter className="p-4 pt-0 flex items-center justify-between">
                <div className="text-xl font-bold text-green-700">
                    ${item.price.toLocaleString()}
                </div>
                <Button variant="secondary" size="icon" className="h-8 w-8 rounded-full">
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
}
