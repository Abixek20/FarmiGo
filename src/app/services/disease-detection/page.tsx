"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, CheckCircle, ImageIcon } from "lucide-react";

interface AnalysisResult {
    disease: string;
    confidence: string;
    treatment: string;
    severity: string;
}

export default function DiseaseDetectionPage() {
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const fileRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!preview) return;
        setAnalyzing(true);
        setResult(null);

        // Mocking AI analysis
        setTimeout(() => {
            setResult({
                disease: "Leaf Rust",
                confidence: "94.2%",
                treatment: "Apply Propiconazole or Tebuconazole fungicide. Ensure proper spacing for better air circulation.",
                severity: "Moderate"
            });
            setAnalyzing(false);
        }, 2000);
    };

    return (
        <div className="p-8">
            <h1 className="mb-2 text-3xl font-bold">Crop Disease Detection</h1>
            <p className="mb-8 text-gray-500">Upload a photo of your crop leaf to get instant AI analysis.</p>
            <div className="grid gap-8 lg:grid-cols-2">
                <Card>
                    <CardContent className="p-6">
                        <form onSubmit={handleUpload} className="flex flex-col gap-6">
                            <div
                                onClick={() => fileRef.current?.click()}
                                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition cursor-pointer relative overflow-hidden"
                            >
                                {preview ? (
                                    <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                                ) : (
                                    <>
                                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                        <p className="mt-2 text-sm text-gray-600">Click to upload crop image</p>
                                        <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 10MB</p>
                                    </>
                                )}
                                <input
                                    ref={fileRef}
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleFileChange}
                                />
                            </div>
                            <Button type="submit" size="lg" disabled={analyzing}>
                                {analyzing ? "Analyzing Image..." : "Analyze Image"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <div>
                    {result && (
                        <Card className={result.disease === "Healthy" ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}>
                            <CardContent className="p-6 space-y-4">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className={`h-6 w-6 ${result.disease === "Healthy" ? "text-green-600" : "text-red-600"}`} />
                                    <h2 className="text-xl font-bold">Analysis Complete</h2>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Detected Condition</p>
                                    <p className={`text-lg font-bold ${result.disease === "Healthy" ? "text-green-600" : "text-red-600"}`}>{result.disease}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Confidence</p>
                                    <p className="text-lg">{result.confidence}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Severity</p>
                                    <p className="text-lg">{result.severity}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Recommended Treatment</p>
                                    <p className="text-md text-gray-800">{result.treatment}</p>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                    {!result && !analyzing && (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400 border-2 border-dashed rounded-lg p-12">
                            <ImageIcon className="h-16 w-16 mb-4 opacity-20" />
                            <p>Upload and analyze an image to see results</p>
                        </div>
                    )}
                    {analyzing && (
                        <div className="flex flex-col items-center justify-center h-full text-green-600 p-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
                            <p className="font-medium">Analyzing your crop image...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
