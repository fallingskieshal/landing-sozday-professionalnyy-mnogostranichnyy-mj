"use client"

export function CryptoBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Crypto platform/icon overlapping pattern */}
      <div className="absolute top-10 left-10 w-64 h-64 blur-3xl opacity-10">
        <div className="text-9xl">Ξ</div>
      </div>
      <div className="absolute top-32 right-20 w-48 h-48 blur-3xl opacity-15">
        <div className="text-8xl">⬣</div>
      </div>
      <div className="absolute bottom-20 left-1/4 w-56 h-56 blur-3xl opacity-10">
        <div className="text-8xl font-bold">ARB</div>
      </div>
      <div className="absolute top-1/3 right-1/3 w-40 h-40 blur-3xl opacity-12">
        <div className="text-7xl font-bold">ZK</div>
      </div>
      <div className="absolute bottom-40 right-10 w-52 h-52 blur-3xl opacity-15">
        <div className="text-8xl">◆</div>
      </div>
      <div className="absolute top-1/2 left-10 w-44 h-44 blur-3xl opacity-10">
        <div className="text-7xl font-bold">OP</div>
      </div>
      <div className="absolute bottom-1/4 left-1/2 w-48 h-48 blur-3xl opacity-12">
        <div className="text-7xl font-bold">BASE</div>
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0066ff]/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8b5cf6]/3 rounded-full blur-3xl" />
    </div>
  )
}
