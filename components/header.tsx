"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export function Header() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo with radar animation */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0066ff] flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-white/30 animate-pulse-glow" />
              </div>
              <div className="absolute inset-0 rounded-full bg-[#00d4ff]/20 animate-ping" />
            </div>
            <span className="text-xl font-bold text-gradient">Airdrop Radar</span>
          </Link>

          {/* Asymmetric Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-[#00d4ff] ${
                pathname === "/" ? "text-[#00d4ff]" : "text-muted-foreground"
              }`}
            >
              Home
            </Link>
            <Link
              href="/whats-new"
              className={`text-sm font-medium transition-colors hover:text-[#00d4ff] ${
                pathname === "/whats-new" ? "text-[#00d4ff]" : "text-muted-foreground"
              }`}
            >
              What&apos;s New
            </Link>
            <Link
              href="/features"
              className={`text-sm font-medium transition-colors hover:text-[#00d4ff] ${
                pathname === "/features" ? "text-[#00d4ff]" : "text-muted-foreground"
              }`}
            >
              Features
            </Link>
          </nav>

          {/* CTA Button */}
          <Button className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:scale-105 transition-all duration-300 text-white font-semibold">
            Get Airdrop Radar Cloud
          </Button>
        </div>
      </div>
    </header>
  )
}
