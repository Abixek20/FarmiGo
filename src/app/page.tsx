import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, ShieldCheck, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex h-16 items-center justify-between border-b px-6 lg:px-12 bg-white">
        <div className="flex items-center gap-2 font-bold text-2xl text-green-700">
          <Leaf className="h-6 w-6" /> Farmigo
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="#" className="hover:text-green-600">Home</Link>
          <Link href="#features" className="hover:text-green-600">Features</Link>
          <Link href="#about" className="hover:text-green-600">About</Link>
        </nav>
        <div className="flex gap-4">
          <Link href="/dashboard">
            <Button variant="ghost">Log In</Button>
          </Link>
          <Link href="/dashboard">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-green-50 to-white py-20 text-center">
          <div className="container mx-auto px-6">
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
              Empowering Farmers,<br />
              <span className="text-green-600">Connecting Future.</span>
            </h1>
            <p className="mb-10 text-lg text-gray-600 max-w-2xl mx-auto">
              Farmigo is your all-in-one assistant for modern farming. Sell your produce directly,
              detect crop diseases with AI, and connect with a community of growers.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="rounded-full px-8">
                  Start Farming Smart <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="rounded-full px-8">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="mb-16 text-3xl font-bold text-center">Why Choose Farmigo?</h2>
            <div className="grid gap-12 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">Direct Marketplace</h3>
                <p className="text-gray-600">Eliminate middlemen. Sell your produce directly to buyers and retailers for fair prices.</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <ShieldCheck className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">AI Disease Detection</h3>
                <p className="text-gray-600">Snap a photo of your crop to instantly detect diseases and get treatment advice.</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <Leaf className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">Community Support</h3>
                <p className="text-gray-600">Join thousands of farmers. Share knowledge, ask questions, and grow together.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 text-center text-sm text-gray-500">
        <p>© 2026 Farmigo. All rights reserved.</p>
      </footer>
    </div>
  );
}
