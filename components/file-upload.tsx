"use client"

import { useState } from "react"
import Image from "next/image"
import { Upload, Loader2, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// ✅ Use your Hugging Face Space backend instead of localhost
//const API_BASE_URL = "http://127.0.0.1:8000"
const API_BASE_URL = "https://pranaykarvi-pneumonia.hf.space"

interface UploadProps {
  // The 'gradcamUrl' parameter now correctly accepts 'string | null'
  onResult: (label: string, confidence: string, gradcamUrl: string | null, model: string) => void
  onNewUpload: () => void
  setIsLoading: (isLoading: boolean) => void
}

export default function FileUpload({ onResult, onNewUpload, setIsLoading }: UploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (file: File | null) => {
    onNewUpload()
    setError(null)

    if (!file) {
      setSelectedFile(null)
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl(null)
      return
    }

    if (!file.type.startsWith("image/")) {
        setError("Invalid file type. Please upload an image.")
        return
    }

    setSelectedFile(file)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(URL.createObjectURL(file))
  }

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    handleFileChange(file)
  }

  const clearSelection = () => {
    handleFileChange(null)
  }

  const handleSubmit = async () => {
    if (!selectedFile) return
    setIsLoading(true)
    setIsProcessing(true)
    setError(null)

    const formData = new FormData()
    formData.append("file", selectedFile)

    try {
      // Request gradcam explicitly with gradcam=true
      const res = await fetch(`${API_BASE_URL}/predict/?model=ensemble&gradcam=true`, {
        method: "POST",
        body: formData,
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.detail || "Prediction failed on the server.")
      }

      const data = await res.json()

      // Backend returns: predicted_class, confidence (float), gradcam_base64, model_used
      const predicted = data.predicted_class ?? data.label ?? null
      const confidenceRaw = typeof data.confidence === "number" ? data.confidence : (parseFloat(data.confidence) || 0)
      const modelUsed = data.model_used ?? data.model ?? "Ensemble"
      const gradcamBase64 = data.gradcam_base64 ?? null

      // Convert base64 to data URI for easy display in <img>
      const fullGradcamUrl =
        gradcamBase64 && typeof gradcamBase64 === "string" && gradcamBase64.length > 0
          ? `data:image/png;base64,${gradcamBase64}`
          : null

      // Format confidence as percentage string
      const confidencePercent = `${(confidenceRaw * 100).toFixed(2)}%`

      onResult(predicted ?? "Unknown", confidencePercent, fullGradcamUrl, modelUsed)

    } catch (err: any) {
      console.error("Upload error:", err)
      setError(`Analysis failed: ${err.message}`)
      onNewUpload()
    } finally {
      setIsLoading(false)
      setIsProcessing(false)
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-4">
      <label
        htmlFor="file-upload"
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        className={cn(
          "w-full h-64 flex justify-center items-center border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all relative",
          isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400",
          previewUrl && "p-0 border-solid",
          isProcessing && "cursor-not-allowed opacity-60"
        )}
      >
        <input
          id="file-upload"
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
          className="hidden"
          disabled={isProcessing}
        />
        {previewUrl ? (
          <>
            <Image
              src={previewUrl}
              alt="X-Ray Preview"
              layout="fill"
              objectFit="contain"
              className="rounded-xl"
            />
            {!isProcessing && (
              <button
                onClick={(e) => { e.preventDefault(); clearSelection(); }}
                className="absolute top-2 right-2 bg-gray-900/50 text-white rounded-full p-1.5 hover:bg-gray-900/70 transition-colors z-10"
                aria-label="Remove image"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-500">
            <Upload className="w-10 h-10" />
            <p className="font-semibold">Click to upload or drag & drop</p>
            <p className="text-sm">PNG, JPG, or JPEG</p>
          </div>
        )}
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {selectedFile && (
        <div className="w-full flex justify-between items-center bg-gray-50 p-2 rounded-md border">
          <p className="text-sm text-gray-700 truncate px-2">{selectedFile.name}</p>
          <Button onClick={handleSubmit} disabled={isProcessing}>
            {isProcessing ? <Loader2 className="h-4 w-4 animate-spin"/> : "Analyze Image"}
          </Button>
        </div>
      )}
    </div>
  )
}
