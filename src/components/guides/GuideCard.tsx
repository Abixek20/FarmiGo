import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlayCircle, Eye, ArrowRight, Sprout, Sun } from "lucide-react";
import Image from "next/image";

interface GuideItem {
    id: string;
    title: string;
    image: string;
    category: string;
    duration?: string;
    season?: string;
    status: "not-started" | "in-progress" | "completed";
    progress: number;
    current_phase?: string;
}

export function GuideCard({ item }: { item: GuideItem }) {
    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow bg-white">
            <div className="relative h-48 w-full">
                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                />
                <div className="absolute top-2 left-2 flex gap-2">
                    <Badge variant="secondary" className="bg-white/90 text-black backdrop-blur-sm">
                        {item.category}
                    </Badge>
                    {item.season && (
                        <Badge variant="secondary" className="bg-white/90 text-black backdrop-blur-sm">
                            <Sun className="w-3 h-3 mr-1 text-orange-500" /> {item.season}
                        </Badge>
                    )}
                </div>
            </div>

            <CardContent className="p-5">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-xl">{item.title}</h3>
                    {item.duration && (
                        <span className="text-xs text-muted-foreground flex items-center">
                            <ClockIcon className="w-3 h-3 mr-1" /> {item.duration}
                        </span>
                    )}
                </div>

                <div className="mb-4">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>{item.current_phase || "Getting Started"}</span>
                        <span>{item.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                            className={`h-2 rounded-full ${item.status === 'in-progress' ? 'bg-green-600' : 'bg-gray-300'}`}
                            style={{ width: `${item.progress === 0 ? 5 : item.progress}%` }}
                        ></div>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="p-5 pt-0">
                {item.status === 'in-progress' ? (
                    <Button className="w-full bg-green-700 hover:bg-green-800">
                        Continue Learning <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                ) : (
                    <Button className="w-full" variant="outline">
                        {item.status === 'not-started' ? (
                            <>Start Guide <PlayCircle className="w-4 h-4 ml-2" /></>
                        ) : (
                            <>View Milestones <Eye className="w-4 h-4 ml-2" /></>
                        )}
                    </Button>
                )}

            </CardFooter>
        </Card>
    );
}

function ClockIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    )
}
