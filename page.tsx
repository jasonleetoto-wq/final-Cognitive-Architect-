"use client"

import { VideoCard } from "@/components/video-card"
import { BottomNav } from "@/components/bottom-nav"
import { MirrorModal } from "@/components/mirror-modal"
import { videoCards } from "@/lib/data"
import { Brain } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#111827]">
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-[#374151] bg-[#111827]/95 backdrop-blur-sm">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5CF6]">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-white">Cognitive Architect</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#8B5CF6]/20 px-3 py-1 text-xs font-medium text-[#8B5CF6]">探索模式</span>
          </div>
        </div>
      </header>

      {/* Main Content - TikTok Style Feed */}
      <main className="snap-y snap-mandatory overflow-y-auto pt-14 pb-20">
        <div className="mx-auto max-w-lg space-y-4 p-4">
          {videoCards.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </main>

      <BottomNav />
      <MirrorModal />
    </div>
  )
}
