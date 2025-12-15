"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CryptoBackground } from "@/components/crypto-background"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <CryptoBackground />
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30">Full Feature Set</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Powerful Features for Airdrop Hunters</h1>
            <p className="text-xl text-muted-foreground">
              Everything you need to discover, track, and claim cryptocurrency airdrops
            </p>
          </div>
        </section>

        {/* Detailed Features - Alternating Layout */}
        <section className="container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto space-y-24">
            {/* Feature 1 - Left aligned */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-[#00d4ff]/20 text-[#00d4ff] border-[#00d4ff]/30">Multi-Chain</Badge>
                <h2 className="text-4xl font-bold mb-4">Scan 18+ Networks in Seconds</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Support for all major blockchain networks including Ethereum, Arbitrum, Optimism, Base, zkSync,
                  Scroll, Linea, Polygon zkEVM, Starknet, and more. Our scanner automatically checks your wallet across
                  every supported network.
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {["Ethereum", "Arbitrum", "Optimism", "Base", "zkSync", "Scroll", "Linea", "Polygon", "Starknet"].map(
                    (network) => (
                      <Badge key={network} variant="secondary" className="bg-muted/50 justify-center py-2">
                        {network}
                      </Badge>
                    ),
                  )}
                </div>
              </div>
              <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50">
                <div className="grid grid-cols-3 gap-4">
                  {["ETH", "ARB", "OP", "BASE", "ZK", "SCR", "LINEA", "MATIC", "STRK"].map((symbol) => (
                    <div
                      key={symbol}
                      className="aspect-square rounded-xl bg-gradient-to-br from-[#00d4ff]/20 to-[#0066ff]/20 border border-[#00d4ff]/30 flex items-center justify-center font-bold text-sm hover:scale-105 transition-transform"
                    >
                      {symbol}
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Feature 2 - Right aligned */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50 lg:order-1 order-2">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-accent/10 border border-accent/30 rounded-lg">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse-glow" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">New Airdrop Detected</p>
                      <p className="text-xs text-muted-foreground">LayerZero • $ZRO Token</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-accent/10 border border-accent/30 rounded-lg">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse-glow" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">Claim Available</p>
                      <p className="text-xs text-muted-foreground">Scroll • $SCR Token</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-muted/30 border border-border rounded-lg opacity-50">
                    <div className="w-3 h-3 bg-gray-500 rounded-full" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">Upcoming Drop</p>
                      <p className="text-xs text-muted-foreground">TBA • Unknown Token</p>
                    </div>
                  </div>
                </div>
              </Card>
              <div className="lg:order-2 order-1">
                <Badge className="mb-4 bg-[#8b5cf6]/20 text-[#8b5cf6] border-[#8b5cf6]/30">Real-Time</Badge>
                <h2 className="text-4xl font-bold mb-4">Never Miss an Opportunity</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Get instant alerts when new airdrops become available for your wallet. Track upcoming drops before
                  they launch and be among the first to claim when they go live.
                </p>
                <ul className="space-y-3">
                  {[
                    "Browser notifications for new airdrops",
                    "Customizable alert preferences",
                    "Upcoming drop calendar",
                    "Historical airdrop archive",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0066ff] flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Feature 3 - Left aligned */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-[#00d4ff]/20 text-[#00d4ff] border-[#00d4ff]/30">Portfolio</Badge>
                <h2 className="text-4xl font-bold mb-4">Track Your Airdrop Portfolio</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Monitor claimed and unclaimed airdrops with real-time value estimates. See your total airdrop
                  earnings, historical performance, and potential value across all networks.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/30">
                    <p className="text-sm text-muted-foreground mb-1">Claimed Value</p>
                    <p className="text-2xl font-bold text-green-400">$12,847</p>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-[#00d4ff]/10 to-[#0066ff]/10 border-[#00d4ff]/30">
                    <p className="text-sm text-muted-foreground mb-1">Unclaimed</p>
                    <p className="text-2xl font-bold text-[#00d4ff]">$3,240</p>
                  </Card>
                </div>
              </div>
              <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50">
                <div className="space-y-4">
                  {[
                    { name: "EigenLayer", amount: "$2,400", status: "Unclaimed", color: "text-[#00d4ff]" },
                    { name: "Arbitrum", amount: "$4,800", status: "Claimed", color: "text-green-400" },
                    { name: "zkSync", amount: "$3,200", status: "Claimed", color: "text-green-400" },
                    { name: "Scroll", amount: "$840", status: "Unclaimed", color: "text-[#00d4ff]" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0066ff]" />
                        <div>
                          <p className="font-semibold text-sm">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.status}</p>
                        </div>
                      </div>
                      <p className={`font-bold ${item.color}`}>{item.amount}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Feature 4 - Right aligned */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50 lg:order-1 order-2">
                <div className="space-y-4">
                  {[
                    { name: "LayerZero", badge: "Potential Airdrop", color: "from-blue-500 to-cyan-500" },
                    { name: "Polyhedra", badge: "No Token Yet", color: "from-purple-500 to-pink-500" },
                    { name: "Across Protocol", badge: "Active Protocol", color: "from-orange-500 to-red-500" },
                  ].map((protocol) => (
                    <div
                      key={protocol.name}
                      className="p-4 bg-muted/30 border border-border rounded-lg hover:border-[#00d4ff]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${protocol.color}`} />
                        <div className="flex-1">
                          <p className="font-semibold">{protocol.name}</p>
                          <Badge variant="secondary" className="text-xs">
                            {protocol.badge}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">Your interactions: 24 transactions</p>
                    </div>
                  ))}
                </div>
              </Card>
              <div className="lg:order-2 order-1">
                <Badge className="mb-4 bg-[#8b5cf6]/20 text-[#8b5cf6] border-[#8b5cf6]/30">Discovery</Badge>
                <h2 className="text-4xl font-bold mb-4">Find Tomorrow&apos;s Airdrops Today</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Discover protocols without tokens that may launch airdrops based on your on-chain activity. Our
                  algorithm analyzes your wallet history to identify potential future airdrops.
                </p>
                <ul className="space-y-3">
                  {[
                    "Protocol activity tracking",
                    "Airdrop probability scoring",
                    "Historical airdrop patterns",
                    "Early adopter detection",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Feature 5 - Left aligned */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-[#00d4ff]/20 text-[#00d4ff] border-[#00d4ff]/30">Security</Badge>
                <h2 className="text-4xl font-bold mb-4">Claim with Confidence</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Direct links to official claim pages with built-in scam protection. We verify all claim links and warn
                  you about potential phishing attempts and malicious contracts.
                </p>
                <ul className="space-y-3">
                  {[
                    "Official link verification",
                    "Scam detection alerts",
                    "Contract safety checks",
                    "Community-verified claims",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0066ff] flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Card className="p-8 bg-card/50 backdrop-blur-xl border-border/50">
                <div className="space-y-4">
                  <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      <span className="font-semibold text-green-400">Verified Safe</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Official claim page • Contract verified</p>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all">
                    Claim Airdrop →
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="container mx-auto px-4 py-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-xl text-muted-foreground">Compare features across Free and Cloud versions</p>
          </div>

          <Card className="max-w-5xl mx-auto p-8 bg-card/50 backdrop-blur-xl border-border/50">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-semibold">Feature</th>
                    <th className="text-center py-4 px-4 font-semibold">Free</th>
                    <th className="text-center py-4 px-4 font-semibold">
                      <Badge className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-white border-0">Cloud</Badge>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Network Scanning", free: "5 networks", cloud: "18+ networks" },
                    { feature: "Scan Frequency", free: "Manual", cloud: "Real-time" },
                    { feature: "Notifications", free: false, cloud: true },
                    { feature: "Portfolio Tracking", free: false, cloud: true },
                    { feature: "Tokenless Discovery", free: false, cloud: true },
                    { feature: "Historical Data", free: "30 days", cloud: "Unlimited" },
                    { feature: "Priority Support", free: false, cloud: true },
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-border/50">
                      <td className="py-4 px-4 text-muted-foreground">{row.feature}</td>
                      <td className="py-4 px-4 text-center">
                        {typeof row.free === "boolean" ? (
                          row.free ? (
                            <svg
                              className="w-5 h-5 text-green-400 mx-auto"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg
                              className="w-5 h-5 text-muted-foreground mx-auto"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          )
                        ) : (
                          <span className="text-sm">{row.free}</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {typeof row.cloud === "boolean" ? (
                          row.cloud ? (
                            <svg
                              className="w-5 h-5 text-[#00d4ff] mx-auto"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg
                              className="w-5 h-5 text-muted-foreground mx-auto"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          )
                        ) : (
                          <span className="text-sm font-semibold text-[#00d4ff]">{row.cloud}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        {/* Bottom CTA */}
        <section className="container mx-auto px-4 py-24">
          <Card className="max-w-4xl mx-auto p-12 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border-[#00d4ff]/30 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Start Hunting?</h2>
            <p className="text-xl text-muted-foreground mb-8">Join 50,000+ crypto hunters using Airdrop Radar</p>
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
