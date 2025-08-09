import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Pneumonia Detection AI",
  description: "AI-powered pneumonia detection from chest X-ray images using deep learning",
  keywords: ["pneumonia", "AI", "medical", "chest x-ray", "deep learning"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">{children}</main>
      </body>
    </html>
  )
}
