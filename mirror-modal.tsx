"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { X, Leaf, Search, Rocket } from "lucide-react"
import { useRouter } from "next/navigation"

export function MirrorModal() {
  const { showMirrorModal, setShowMirrorModal, mirrorContent } = useApp()
  const router = useRouter()

  if (!showMirrorModal || !mirrorContent) return null

  const handleTryNow = () => {
    setShowMirrorModal(false)
    router.push("/challenge")
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="relative mx-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#374151] bg-[#1F2937] p-6 shadow-2xl">
        <button
          onClick={() => setShowMirrorModal(false)}
          className="absolute right-4 top-4 text-gray-400 transition-colors hover:text-gray-200"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="mb-6 text-center text-xl font-bold text-white">认知镜像反馈</h2>

        <div className="space-y-4">
          {/* Strength Section */}
          <div className="rounded-xl bg-emerald-500/10 p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20">
                <Leaf className="h-4 w-4 text-emerald-400" />
              </div>
              <h3 className="font-semibold text-emerald-400">你的优势</h3>
            </div>
            <p className="text-sm leading-relaxed text-emerald-100/90">{mirrorContent.strength}</p>
          </div>

          {/* Perspective Section */}
          <div className="rounded-xl bg-blue-500/10 p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/20">
                <Search className="h-4 w-4 text-blue-400" />
              </div>
              <h3 className="font-semibold text-blue-400">一个有趣的视角</h3>
            </div>
            <p className="text-sm leading-relaxed text-blue-100/90">{mirrorContent.perspective}</p>
          </div>

          {/* Invitation Section */}
          <div className="rounded-xl bg-[#8B5CF6]/10 p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B5CF6]/20">
                <Rocket className="h-4 w-4 text-[#8B5CF6]" />
              </div>
              <h3 className="font-semibold text-[#8B5CF6]">进阶邀请</h3>
            </div>
            <p className="text-sm leading-relaxed text-purple-100/90">{mirrorContent.invitation}</p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Button
            variant="outline"
            className="flex-1 border-[#374151] bg-transparent text-gray-300 hover:bg-[#374151] hover:text-white"
            onClick={() => setShowMirrorModal(false)}
          >
            稍后再说
          </Button>
          <Button className="flex-1 bg-[#8B5CF6] text-white hover:bg-[#7C3AED]" onClick={handleTryNow}>
            立即尝试（5分钟）
          </Button>
        </div>
      </div>
    </div>
  )
}
