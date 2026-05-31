"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, ShoppingCart, CloudSun, Users, Sprout, Tractor, Beef, BookOpen, Handshake } from "lucide-react";

const routes = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/dashboard",
        color: "text-sky-500",
    },
    {
        label: "Marketplace",
        icon: ShoppingCart,
        href: "/marketplace",
        color: "text-violet-500",
    },
    {
        label: "Services",
        icon: Sprout,
        href: "/services",
        color: "text-pink-700",
    },
    {
        label: "Weather",
        icon: CloudSun,
        href: "/weather",
        color: "text-orange-700",
    },
    {
        label: "Rentals",
        icon: Tractor,
        href: "/rentals",
        color: "text-blue-600",
    },
    {
        label: "Contracts",
        icon: Handshake,
        href: "/contracts",
        color: "text-indigo-600",
    },
    {
        label: "Livestock",
        icon: Beef,
        href: "/livestock",
        color: "text-amber-700",
    },
    {
        label: "Guides",
        icon: BookOpen,
        href: "/guides",
        color: "text-green-600",
    },
    {
        label: "Community",
        icon: Users,
        href: "/community",
        color: "text-emerald-500",
    },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full flex-col space-y-4 bg-gray-900 py-4 text-white">
            <div className="flex-1 px-3 py-2">
                <Link href="/dashboard" className="mb-14 flex items-center pl-3">
                    <h1 className="text-2xl font-bold">Farmigo</h1>
                </Link>
                <div className="space-y-1">
                    {routes.map((route) => (
                        <Link
                            key={route.href}
                            href={route.href}
                            className={cn(
                                "group flex w-full justify-start rounded-lg p-3 text-sm font-medium transition duration-150 hover:bg-white/10 hover:text-white",
                                pathname === route.href ? "bg-white/10 text-white" : "text-zinc-400"
                            )}
                        >
                            <div className="flex items-center flex-1">
                                <route.icon className={cn("mr-3 h-5 w-5", route.color)} />
                                {route.label}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
