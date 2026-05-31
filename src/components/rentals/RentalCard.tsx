import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Users, CheckCircle } from "lucide-react";
import Image from "next/image";

interface RentalItem {
    id: string;
    title: string;
    location: string;
    distance: string;
    price: number;
    rating: number;
    image: string;
    verified: boolean;
    groupSavings?: {
        required: number;
        discount: number;
        current: number;
    };
}

export function RentalCard({ item }: { item: RentalItem }) {
    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 w-full">
                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                />
                {item.verified && (
                    <Badge className="absolute top-2 left-2 bg-green-600 hover:bg-green-700">
                        <CheckCircle className="w-3 h-3 mr-1" /> VERIFIED
                    </Badge>
                )}
                <div className="absolute bottom-2 left-2 bg-black/60 text-white px-2 py-1 rounded text-sm font-bold">
                    ${item.price} / day
                </div>
            </div>

            <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <div className="flex items-center text-amber-500">
                        <span className="font-bold mr-1">{item.rating}</span>
                        <Star className="w-4 h-4 fill-current" />
                    </div>
                </div>

                <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <MapPin className="w-4 h-4 mr-1" />
                    {item.location} ({item.distance})
                </div>

                {item.groupSavings && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                        <div className="flex items-center text-green-800 font-semibold mb-1 text-sm">
                            <Users className="w-4 h-4 mr-2" />
                            GROUP BOOKING SAVINGS
                        </div>
                        <p className="text-sm text-green-700 mb-2">
                            Join {item.groupSavings.required - item.groupSavings.current} others to save {item.groupSavings.discount}%
                        </p>
                        <div className="w-full bg-green-200 rounded-full h-1.5">
                            <div
                                className="bg-green-600 h-1.5 rounded-full"
                                style={{ width: `${(item.groupSavings.current / item.groupSavings.required) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                )}
            </CardContent>

            <CardFooter className="p-4 pt-0 gap-2">
                <Button className="flex-1 bg-green-700 hover:bg-green-800">Rent Now</Button>
                <Button variant="outline" className="flex-1 border-green-700 text-green-700 hover:bg-green-50">Start Group</Button>
            </CardFooter>
        </Card>
    );
}
