"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function Header() {
    const router = useRouter();
    return (
        <div className="flex h-16 w-full items-center justify-end border-b px-6 bg-white">
            <div className="flex items-center gap-x-4">
                <span className="text-sm font-medium text-gray-700">
                    Hello, Farmer
                </span>
                <Button variant="outline" size="sm" onClick={() => router.push("/")}>
                    Exit
                </Button>
            </div>
        </div>
    );
}
