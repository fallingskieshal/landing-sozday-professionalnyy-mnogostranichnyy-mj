"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CryptoBackground } from "@/components/crypto-background"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <CryptoBackground />
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
              Never Miss a <span className="text-gradient">Crypto Airdrop</span> Again
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance">
              Automatically scan your wallet across 18+ networks. Find unclaimed tokens worth thousands — EIGEN, ARB,
              ZK, SCR and more.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:scale-105 transition-all duration-300 text-white font-semibold text-lg px-8"
              >
                Get Airdrop Radar Cloud
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#00d4ff]/50 hover:bg-[#00d4ff]/10 text-lg px-8 bg-transparent"
              >
                Watch Demo
              </Button>
            </div>

            {/* Live Counter */}
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-card/50 backdrop-blur-xl border border-[#00d4ff]/30 rounded-full">
              <div className="w-2 h-2 bg-[#00d4ff] rounded-full animate-pulse-glow" />
              <span className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">142,847</span> airdrops discovered
              </span>
            </div>

            {/* Floating Popular Drops */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { name: "EigenLayer", symbol: "EIGEN", color: "from-blue-500 to-cyan-500" },
                { name: "Arbitrum", symbol: "ARB", color: "from-blue-400 to-blue-600" },
                { name: "zkSync", symbol: "ZK", color: "from-purple-500 to-pink-500" },
                { name: "Scroll", symbol: "SCR", color: "from-orange-500 to-red-500" },
                { name: "Starknet", symbol: "STRK", color: "from-indigo-500 to-purple-500" },
              ].map((token) => (
                <Card
                  key={token.symbol}
                  className="p-4 bg-card/50 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/50 transition-all hover:scale-105 animate-float"
                >
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${token.color} mx-auto mb-2`} />
                  <p className="text-sm font-semibold">{token.symbol}</p>
                  <p className="text-xs text-muted-foreground">{token.name}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Drops Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30">Trending Now</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Real Valuable Airdrops</h2>
            <p className="text-xl text-muted-foreground">Discover what others are claiming right now</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              {
                name: "EigenLayer",
                symbol: "$EIGEN",
                amount: "Average claim: $2,400+",
                status: "Live",
                color: "from-blue-500 to-cyan-500",
              },
              {
                name: "Arbitrum",
                symbol: "$ARB",
                amount: "1.1B tokens distributed",
                status: "Ended",
                color: "from-blue-400 to-blue-600",
              },
              {
                name: "zkSync",
                symbol: "$ZK",
                amount: "3.6B $ZK airdrop",
                status: "Live",
                color: "from-purple-500 to-pink-500",
              },
              {
                name: "Scroll",
                symbol: "$SCR",
                amount: "$SCR available to claim",
                status: "Live",
                color: "from-orange-500 to-red-500",
              },
            ].map((drop) => (
              <Card
                key={drop.symbol}
                className="p-6 bg-card/50 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/50 transition-all hover:scale-105"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${drop.color} mb-4`} />
                <h3 className="text-xl font-bold mb-1">{drop.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{drop.symbol}</p>
                <p className="text-sm font-semibold mb-4">{drop.amount}</p>
                <Badge
                  variant={drop.status === "Live" ? "default" : "secondary"}
                  className={drop.status === "Live" ? "bg-green-500/20 text-green-400 border-green-500/30" : ""}
                >
                  {drop.status}
                </Badge>
              </Card>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground">Everything you need to find and claim airdrops</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <Card className="p-8 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/50 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#0066ff] flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Multi-chain Scanner</h3>
              <p className="text-muted-foreground mb-4">
                Scan 18+ networks instantly including Ethereum, Arbitrum, Optimism, Base, zkSync, Scroll, Linea, and
                Polygon.
              </p>
              <div className="flex flex-wrap gap-2">
                {["ETH", "ARB", "OP", "BASE", "ZK", "SCROLL"].map((net) => (
                  <Badge key={net} variant="secondary" className="bg-muted/50">
                    {net}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Feature 2 */}
            <Card className="p-8 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/50 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Real-time Tracking</h3>
              <p className="text-muted-foreground">
                Track upcoming drops before they launch. Get instant notifications when new airdrops become available
                for your wallet.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="p-8 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/50 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0066ff] to-[#8b5cf6] flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Tokenless Protocol Finder</h3>
              <p className="text-muted-foreground">
                Discover promising protocols before token launch. Find tomorrow&apos;s airdrops based on your on-chain
                activity.
              </p>
            </Card>

            {/* Feature 4 */}
            <Card className="p-8 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/50 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6] flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">One-click Claim</h3>
              <p className="text-muted-foreground">
                Direct links to official claim pages with built-in scam protection. Claim your airdrops safely and
                efficiently.
              </p>
            </Card>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Trusted by 50,000+ Crypto Hunters</h2>
            <p className="text-xl text-muted-foreground">Join thousands finding hidden airdrops daily</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: "Alex Chen",
                role: "DeFi Trader",
                quote: "Found $3,200 worth of unclaimed tokens I had no idea about. This tool is incredible!",
                avatar: "👨‍💼",
              },
              {
                name: "Sarah Kim",
                role: "Crypto Investor",
                quote: "Never miss an airdrop again. The multi-chain support is exactly what I needed.",
                avatar: "👩‍💻",
              },
              {
                name: "Mike Johnson",
                role: "NFT Collector",
                quote: "Discovered EIGEN and ARB airdrops worth thousands. Best Chrome extension for crypto.",
                avatar: "👨‍🎨",
              },
            ].map((testimonial) => (
              <Card key={testimonial.name} className="p-6 bg-card/50 backdrop-blur-xl border-border/50">
                <p className="text-sm text-muted-foreground mb-4">&quot;{testimonial.quote}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0066ff] flex items-center justify-center text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Start finding airdrops in 3 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Install Extension",
                description: "Add Airdrop Radar to your Chrome browser in seconds",
              },
              { step: "2", title: "Enter Wallet", description: "Paste your wallet address - no connection required" },
              {
                step: "3",
                title: "Claim Airdrops",
                description: "View all available airdrops and claim with one click",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0066ff] flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="container mx-auto px-4 py-24">
          <Card className="max-w-4xl mx-auto p-12 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border-[#00d4ff]/30 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Start Finding Hidden Airdrops Today</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join 50,000+ crypto hunters already using Airdrop Radar
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:scale-105 transition-all duration-300 text-white font-semibold text-lg px-12"
            >
              Get Airdrop Radar Cloud
            </Button>
            <p className="text-sm text-muted-foreground mt-4">Free to install • No wallet connection required</p>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}
