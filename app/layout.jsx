import { GeistMono } from "geist/font/mono"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata = {
  title: "Groves - Luxury Resort & Entertainment",
  description: "Experience the new era of luxury at Groves Resort",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`font-sans ${inter.variable} ${GeistMono.variable}`}>{children}</body>
    </html>
  )
}
