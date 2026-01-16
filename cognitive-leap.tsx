"use client"

import { useApp } from "@/lib/app-context"
import { tagModelRelations } from "@/lib/data"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, ArrowRight, X } from "lucide-react"

const tags = [
  { id: "t1", name: "风险计算", category: "decision" },
  { id: "t2", name: "压力决策", category: "decision" },
  { id: "t3", name: "模式识别", category: "analysis" },
  { id: "t4", name: "叙事结构", category: "analysis" },
  { id: "t5", name: "多线运营", category: "system" },
  { id: "t6", name: "注意力引导", category: "system" },
  { id: "t7", name: "情感共鸣", category: "creativity" },
  { id: "t8", name: "跨界联想", category: "creativity" },
] as const

const categoryColors: Record<string, string> = {
  decision: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  analysis: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  system: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  creativity: "bg-pink-500/20 text-pink-400 border-pink-500/30",
}

export default function CognitiveLeap() {
  const { progress, selectedTag, clickTag, setSelectedTag } = useApp()

  const relation = selectedTag ? tagModelRelations[selectedTag] : null

  return (
    <div className="space-y-6">
      {/* Tag Grid */}
      <div className="grid grid-cols-2 gap-3">
        {tags.map((tag) => {
          const clickCount = progress.clickedTags[tag.name] || 0
          const isSelected = selectedTag === tag.name

          return (
            <motion.button
              key={tag.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => clickTag(tag.name)}
              className={cn(
                "relative p-4 rounded-xl border transition-all text-left",
                categoryColors[tag.category],
                isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
              )}
            >
              <span className="font-medium">{tag.name}</span>
              {clickCount > 0 && (
                <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {clickCount}
                </span>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Cognitive Leap Panel */}
      <AnimatePresence>
        {selectedTag && relation && (
          <motion.div
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 20, height: 0 }}
            className="relative overflow-hidden"
          >
            <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/20">
              <button
                onClick={() => setSelectedTag(null)}
                className="absolute top-3 right-3 p-1 rounded-full hover:bg-white/10"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">认知飞跃</span>
              </div>

              <p className="text-sm text-foreground/90 mb-4">{relation.insight}</p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  关联模型：<span className="text-primary">{relation.model}</span>
                </span>
                <button className="flex items-center gap-1 text-xs text-primary hover:underline">
                  深入学习 <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
