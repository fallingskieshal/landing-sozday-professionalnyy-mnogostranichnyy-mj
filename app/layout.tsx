import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Airdrop Radar - Never Miss a Crypto Airdrop",
  description:
    "Automatically scan your wallet across 18+ networks. Find unclaimed tokens worth thousands — EIGEN, ARB, ZK, SCR and more.",
  generator: "Airdrop Radar",
  keywords: ["crypto", "airdrop", "blockchain", "cryptocurrency", "web3", "DeFi"],
  openGraph: {
    title: "Airdrop Radar - Never Miss a Crypto Airdrop",
    description: "Automatically scan your wallet across 18+ networks",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
