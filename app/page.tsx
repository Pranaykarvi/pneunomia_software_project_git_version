"use client"

import { useState } from "react"
import FileUpload from "@/components/file-upload"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, Brain, Shield, AlertTriangle, Loader2 } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const [result, setResult] = useState<string | null>(null)
  const [confidence, setConfidence] = useState<string | null>(null)
  const [gradcamUrl, setGradcamUrl] = useState<string | null>(null)
  const [modelUsed, setModelUsed] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleResult = (
    label: string,
    conf: string,
    gradcam: string | null,
    model: string
  ) => {
    setResult(label)
    setConfidence(conf)
    setGradcamUrl(gradcam)
    setModelUsed(model)
  }

  const handleNewUpload = () => {
    setResult(null)
    setConfidence(null)
    setGradcamUrl(null)
    setModelUsed(null)
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-gray-100">
            AI-Powered <span className="text-blue-600">Pneumonia Detection</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Upload a chest X-ray for an instant AI-based analysis.
          </p>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="items-center text-center">
              <Brain className="h-10 w-10 text-blue-600" />
              <CardTitle>AI-Powered</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Uses an ensemble of deep learning models for higher accuracy.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="items-center text-center">
              <Stethoscope className="h-10 w-10 text-green-600" />
              <CardTitle>Explainable AI</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Generates Grad-CAM visualizations to highlight areas of interest.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="items-center text-center">
              <Shield className="h-10 w-10 text-purple-600" />
              <CardTitle>Private & Secure</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Your images are processed securely and are not stored.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Upload Section */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Upload Chest X-Ray</CardTitle>
            <CardDescription>
              Drag and drop an image or click to select a file.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FileUpload
              onResult={handleResult}
              onNewUpload={handleNewUpload}
              setIsLoading={setIsLoading}
            />
          </CardContent>
        </Card>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-center items-center text-center p-6 space-x-2">
            <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            <p className="text-lg text-gray-600">Analyzing image, please wait...</p>
          </div>
        )}

        {/* Results Section - Renders only when loading is false and a result exists */}
        {!isLoading && result && (
          <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 shadow-lg">
            <CardHeader>
              <CardTitle className="text-blue-800">Diagnosis Result</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8 items-start">
              {/* Left Column: Prediction Details */}
              <div className="space-y-4">
                <div className="space-y-2 text-lg">
                  <p>
                    <strong>Prediction:</strong>{" "}
                    <span className={`font-semibold ${result.toLowerCase() === 'pneumonia' ? 'text-red-600' : 'text-green-600'}`}>{result}</span>
                  </p>
                  <p>
                    <strong>Confidence:</strong>{" "}
                    <span className="font-semibold text-black">{confidence}</span>
                  </p>
                  <p>
                    <strong>Model Used:</strong>{" "}
                    {modelUsed ? (
                      <Badge variant="outline" className="uppercase tracking-wide">{modelUsed}</Badge>
                    ) : (
                      <span className="text-gray-400 italic">Not Available</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Right Column: Grad-CAM Visualization */}
              <div className="space-y-3">
                <p className="text-blue-800 font-semibold">Grad-CAM Visualization:</p>
                {gradcamUrl ? (
                  <>
                    <div className="relative aspect-square w-full bg-slate-50 rounded-md border">
                      <Image
                        src={gradcamUrl}
                        alt="GradCAM Visualization"
                        layout="fill"
                        objectFit="contain"
                        className="rounded-md"
                      />
                    </div>
                    <div className="text-center">
                      <a href={gradcamUrl} download="gradcam.png">
                        <Button variant="secondary">Download Visualization</Button>
                      </a>
                    </div>
                  </>
                ) : (
                  <div className="aspect-square w-full flex items-center justify-center bg-slate-100 rounded-md border text-center p-4">
                    <p className="text-gray-500">Visualization not available for this prediction.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Disclaimer */}
        <div className="flex items-start gap-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-900">
          <AlertTriangle className="h-5 w-5 mt-0.5" />
          <div>
            <strong>Disclaimer:</strong> This tool is intended for educational and research
            purposes only. It is not a substitute for professional medical
            diagnosis. Always consult with a qualified healthcare provider.
          </div>
        </div>
      </div>
    </div>
  )
}