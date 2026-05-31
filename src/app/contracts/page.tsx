"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Handshake, ShieldCheck, Clock, Plus, Search, X } from "lucide-react";

export default function ContractsPage() {
    const [contracts, setContracts] = useState<any[]>([
        { id: '1', buyer: 'Reliance Fresh', crop: 'Rice', quantity: '100 Tons', price: '₹45000 / Ton', duration: '1 Year', status: 'Open', created_at: new Date().toISOString() },
        { id: '2', buyer: 'Big Bazaar', crop: 'Wheat', quantity: '50 Tons', price: '₹32000 / Ton', duration: '6 Months', status: 'Negotiating', created_at: new Date().toISOString() }
    ]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ buyer: "", crop: "", quantity: "", price: "", duration: "", status: "Open" });
    const [submitting, setSubmitting] = useState(false);

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const newContract = {
            ...formData,
            id: Math.random().toString(),
            created_at: new Date().toISOString()
        };
        setContracts([newContract, ...contracts]);
        setShowForm(false);
        setFormData({ buyer: "", crop: "", quantity: "", price: "", duration: "", status: "Open" });
        setSubmitting(false);
    };

    const filtered = contracts.filter(c =>
        c.buyer?.toLowerCase().includes(search.toLowerCase()) || c.crop?.toLowerCase().includes(search.toLowerCase())
    );

    const stats = { active: contracts.filter(c => c.status !== "Closed").length, open: contracts.filter(c => c.status === "Open").length, negotiating: contracts.filter(c => c.status === "Negotiating").length };

    return (
        <div className="flex min-h-screen bg-gray-50 p-8">
            <main className="w-full max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Contract Farming</h1>
                        <p className="text-gray-600">Secure your income with guaranteed buyers and transparent agreements.</p>
                    </div>
                    <Button className="bg-green-700 hover:bg-green-800" onClick={() => setShowForm(!showForm)}>
                        {showForm ? <><X className="w-4 h-4 mr-2" /> Cancel</> : <><Plus className="w-4 h-4 mr-2" /> Create Agreement</>}
                    </Button>
                </div>

                {showForm && (
                    <Card className="mb-8 border-green-200">
                        <CardHeader><CardTitle>New Contract Agreement</CardTitle></CardHeader>
                        <CardContent>
                            <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-2">
                                <Input placeholder="Buyer Name" value={formData.buyer} onChange={e => setFormData({ ...formData, buyer: e.target.value })} required />
                                <Input placeholder="Crop" value={formData.crop} onChange={e => setFormData({ ...formData, crop: e.target.value })} required />
                                <Input placeholder='Quantity (e.g. "50 Tons")' value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} required />
                                <Input placeholder='Price (e.g. "$350 / Ton")' value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                                <Input placeholder='Duration (e.g. "6 Months")' value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} required />
                                <Button type="submit" className="bg-green-700 hover:bg-green-800" disabled={submitting}>
                                    {submitting ? "Creating..." : "Create Contract"}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <div className="grid gap-6 lg:grid-cols-3 mb-8">
                    <Card className="bg-blue-50 border-blue-200">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="bg-blue-100 p-3 rounded-full text-blue-700"><Handshake className="w-6 h-6" /></div>
                            <div><p className="text-sm font-medium text-blue-900">Active Contracts</p><h3 className="text-2xl font-bold text-blue-700">{stats.active}</h3></div>
                        </CardContent>
                    </Card>
                    <Card className="bg-green-50 border-green-200">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="bg-green-100 p-3 rounded-full text-green-700"><ShieldCheck className="w-6 h-6" /></div>
                            <div><p className="text-sm font-medium text-green-900">Open Contracts</p><h3 className="text-2xl font-bold text-green-700">{stats.open}</h3></div>
                        </CardContent>
                    </Card>
                    <Card className="bg-purple-50 border-purple-200">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="bg-purple-100 p-3 rounded-full text-purple-700"><Clock className="w-6 h-6" /></div>
                            <div><p className="text-sm font-medium text-purple-900">Negotiating</p><h3 className="text-2xl font-bold text-purple-700">{stats.negotiating}</h3></div>
                        </CardContent>
                    </Card>
                </div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                        <Input className="pl-9 bg-white" placeholder="Search buyers or crops..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                </div>

                <div className="grid gap-6">
                    {loading ? <p>Loading contracts...</p> : filtered.map((contract) => (
                        <Card key={contract.id} className="hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-start justify-between pb-2">
                                <div>
                                    <CardTitle className="text-lg font-bold">{contract.buyer}</CardTitle>
                                    <CardDescription>Seeking: {contract.crop}</CardDescription>
                                </div>
                                <Badge variant={contract.status === "Open" ? "default" : "secondary"} className={contract.status === "Open" ? "bg-green-600" : ""}>
                                    {contract.status}
                                </Badge>
                            </CardHeader>
                            <CardContent>
                                <div className="grid sm:grid-cols-4 gap-4 text-sm">
                                    <div><p className="text-muted-foreground">Quantity</p><p className="font-semibold">{contract.quantity}</p></div>
                                    <div><p className="text-muted-foreground">Target Price</p><p className="font-semibold text-green-700">{contract.price}</p></div>
                                    <div><p className="text-muted-foreground">Duration</p><p className="font-semibold">{contract.duration}</p></div>
                                    <div><p className="text-muted-foreground">Posted</p><p className="font-semibold">{new Date(contract.created_at).toLocaleDateString()}</p></div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                    {!loading && filtered.length === 0 && <p className="text-center text-gray-500 py-8">No contracts found.</p>}
                </div>
            </main>
        </div>
    );
}
