"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { type VideoCard as VideoCardType, tagModelRelations } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Play, Heart, MessageCircle, Share2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface VideoCardProps {
  video: VideoCardType
}

export function VideoCard({ video }: VideoCardProps) {
  const { clickTag, selectedTag } = useApp()
  const [expandedTag, setExpandedTag] = useState<string | null>(null)
  const [liked, setLiked] = useState(false)
  const router = useRouter()

  const handleTagClick = (tagName: string) => {
    clickTag(tagName)
    setExpandedTag(expandedTag === tagName ? null : tagName)
  }

  const tagRelation = expandedTag ? tagModelRelations[expandedTag] : null

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className="relative flex h-[calc(100vh-8rem)] w-full snap-start flex-col"
    >
      {/* Video/Image Area */}
      <div className="relative flex-1 overflow-hidden rounded-t-2xl bg-[#1F2937]">
        <Image src={video.thumbnail || "/placeholder.svg"} alt={video.title} fill className="object-cover" />

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <button className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform hover:scale-110">
            <Play className="h-8 w-8 fill-white text-white" />
          </button>
        </div>

        {/* Side Actions */}
        <div className="absolute bottom-20 right-4 flex flex-col gap-4">
          <button onClick={() => setLiked(!liked)} className="flex flex-col items-center gap-1">
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full transition-all",
                liked ? "bg-red-500 text-white" : "bg-white/10 text-white backdrop-blur-sm hover:bg-white/20",
              )}
            >
              <Heart className={cn("h-6 w-6", liked && "fill-current")} />
            </div>
            <span className="text-xs text-white">{liked ? "1.3k" : "1.2k"}</span>
          </button>

          <button className="flex flex-col items-center gap-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">
              <MessageCircle className="h-6 w-6" />
            </div>
            <span className="text-xs text-white">234</span>
          </button>

          <button className="flex flex-col items-center gap-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">
              <Share2 className="h-6 w-6" />
            </div>
            <span className="text-xs text-white">分享</span>
          </button>
        </div>

        {/* Category Badge */}
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-[#8B5CF6]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {video.category}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="rounded-b-2xl bg-[#1F2937] p-4">
        <h3 className="mb-3 text-lg font-semibold text-white">{video.title}</h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {video.tags.map((tag) => {
            const isExpanded = expandedTag === tag.name
            const isSelected = selectedTag === tag.name
            return (
              <button
                key={tag.id}
                onClick={() => handleTagClick(tag.name)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-300",
                  isExpanded || isSelected
                    ? "bg-[#06B6D4] text-white shadow-[0_0_20px_rgba(6,182,212,0.5)] animate-pulse"
                    : "bg-[#374151] text-gray-300 hover:bg-[#4B5563]",
                )}
              >
                #{tag.name}
              </button>
            )
          })}
        </div>

        {/* Cognitive Leap Panel */}
        {expandedTag && tagRelation && (
          <div className="mt-4 animate-in slide-in-from-bottom-4 rounded-xl border border-[#06B6D4]/30 bg-[#06B6D4]/10 p-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="text-2xl">🌳</span>
              <span className="font-semibold text-[#06B6D4]">关联模型：{tagRelation.model}</span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-gray-300">{tagRelation.insight}</p>
            <Button onClick={() => router.push("/learn")} className="w-full bg-[#8B5CF6] text-white hover:bg-[#7C3AED]">
              尝试一次迁移挑战 (3分钟)
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
