import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bug, Sprout, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
    return (
        <div className="p-8">
            <h1 className="mb-2 text-3xl font-bold">AI Services & Tools</h1>
            <p className="mb-8 text-gray-500">Smart farming tools powered by data and AI.</p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Link href="/services/disease-detection">
                    <Card className="hover:bg-slate-50 transition cursor-pointer hover:shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-lg font-medium">Disease Detection</CardTitle>
                            <Bug className="h-6 w-6 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Upload images of your crops to detect diseases early using our AI model.</p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/services/fertilizer">
                    <Card className="hover:bg-slate-50 transition cursor-pointer hover:shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-lg font-medium">Fertilizer Calculator</CardTitle>
                            <Sprout className="h-6 w-6 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Get tailored fertilizer recommendations based on crop, soil type, and land size.</p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/services/prices">
                    <Card className="hover:bg-slate-50 transition cursor-pointer hover:shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-lg font-medium">Mandi Prices</CardTitle>
                            <TrendingUp className="h-6 w-6 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Check daily market rates for crops across major Indian mandis.</p>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>
    );
}
