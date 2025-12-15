"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CryptoBackground } from "@/components/crypto-background"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function WhatsNewPage() {
  return (
    <div className="min-h-screen">
      <CryptoBackground />
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30">Latest Updates</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">What&apos;s New in Airdrop Radar</h1>
            <p className="text-xl text-muted-foreground">
              Stay up to date with new features, improvements, and network integrations
            </p>
          </div>
        </section>

        {/* Updates Section */}
        <section className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Update 1 */}
            <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/30 transition-all">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <Badge className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-white border-0 text-lg px-4 py-1">
                    v2.5.0
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">Dec 10, 2024</p>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3">LayerZero & Scroll Support</h2>
                  <p className="text-muted-foreground mb-4">
                    Added support for LayerZero and Scroll networks with automatic airdrop detection. Now scan for
                    cross-chain messaging protocol airdrops and Scroll ecosystem rewards.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">New</Badge>
                    <Badge variant="secondary">Networks</Badge>
                    <Badge variant="secondary">LayerZero</Badge>
                    <Badge variant="secondary">Scroll</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Update 2 */}
            <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/30 transition-all">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <Badge className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-white border-0 text-lg px-4 py-1">
                    v2.4.0
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">Nov 28, 2024</p>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3">Enhanced Dashboard</h2>
                  <p className="text-muted-foreground mb-4">
                    Completely redesigned dashboard with real-time portfolio tracking. See your total airdrop value,
                    claimed vs unclaimed tokens, and historical performance at a glance.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Improved</Badge>
                    <Badge variant="secondary">Dashboard</Badge>
                    <Badge variant="secondary">UI/UX</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Update 3 */}
            <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/30 transition-all">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <Badge className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-white border-0 text-lg px-4 py-1">
                    v2.3.0
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">Nov 15, 2024</p>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3">Batch Claim Feature</h2>
                  <p className="text-muted-foreground mb-4">
                    Claim multiple airdrops at once with our new batch processing feature. Save time and gas fees by
                    bundling your claims into single transactions where supported.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">New</Badge>
                    <Badge variant="secondary">Feature</Badge>
                    <Badge variant="secondary">Claims</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Update 4 */}
            <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/30 transition-all">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <Badge className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-white border-0 text-lg px-4 py-1">
                    v2.2.0
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">Nov 1, 2024</p>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3">EigenLayer Integration</h2>
                  <p className="text-muted-foreground mb-4">
                    Full support for EigenLayer restaking rewards detection. Automatically track your EIGEN token
                    eligibility and claim rewards from restaking activities across multiple protocols.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">New</Badge>
                    <Badge variant="secondary">Integration</Badge>
                    <Badge variant="secondary">EigenLayer</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Update 5 */}
            <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/30 transition-all">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <Badge className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-white border-0 text-lg px-4 py-1">
                    v2.1.0
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">Oct 18, 2024</p>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3">Performance Improvements</h2>
                  <p className="text-muted-foreground mb-4">
                    Significant performance upgrades across all features. 50% faster scanning times, improved memory
                    usage, and smoother UI interactions.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Improved</Badge>
                    <Badge variant="secondary">Performance</Badge>
                    <Badge variant="secondary">Optimization</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Update 6 */}
            <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50 hover:border-[#00d4ff]/30 transition-all">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <Badge className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-white border-0 text-lg px-4 py-1">
                    v2.0.0
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">Oct 5, 2024</p>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3">Major UI Redesign</h2>
                  <p className="text-muted-foreground mb-4">
                    Complete visual overhaul with modern dark theme, improved navigation, and enhanced user experience.
                    New color palette inspired by the crypto ecosystem.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Major</Badge>
                    <Badge variant="secondary">Design</Badge>
                    <Badge variant="secondary">UI/UX</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Subscribe Section */}
        <section className="container mx-auto px-4 py-24">
          <Card className="max-w-3xl mx-auto p-12 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border-[#00d4ff]/30 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Notified About New Features</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Be the first to know when we add support for new networks and features
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input type="email" placeholder="Enter your email" className="bg-background/50 border-border/50" />
              <Button className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:scale-105 transition-all duration-300 text-white font-semibold whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}
