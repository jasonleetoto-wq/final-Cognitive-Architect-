"use client"

import { motion } from "framer-motion"
import { Sparkles, Clock, Target, Lock, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { ThinkingModel } from "@/lib/data"
import { getRecommendationReasons, type UserContext } from "@/lib/recommendations"

interface RecommendationCardProps {
  model: ThinkingModel
  userContext: UserContext
  rank: number
  onSelect: (model: ThinkingModel) => void
}

export function RecommendationCard({ model, userContext, rank, onSelect }: RecommendationCardProps) {
  const reasons = getRecommendationReasons(model, userContext)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: rank * 0.1 }}>
      <Card
        className={`relative overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 ${
          !model.unlocked ? "opacity-70" : ""
        }`}
      >
        {rank === 0 && (
          <div className="absolute right-0 top-0 rounded-bl-lg bg-primary px-3 py-1">
            <span className="flex items-center gap-1 text-xs font-medium text-primary-foreground">
              <Sparkles className="h-3 w-3" />
              最佳匹配
            </span>
          </div>
        )}

        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl">
              {model.icon}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground">{model.name}</h3>
                {!model.unlocked && <Lock className="h-4 w-4 text-muted-foreground" />}
              </div>

              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{model.description}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {reasons.slice(0, 2).map((reason, i) => (
                  <Badge key={i} variant="secondary" className="bg-primary/10 text-primary text-xs">
                    {reason}
                  </Badge>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {model.appliedCount > 0 ? `已用${model.appliedCount}次` : "未使用"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="h-3 w-3" />
                    {model.relatedTags.length}个相关场景
                  </span>
                </div>

                <Button
                  size="sm"
                  variant={model.unlocked ? "default" : "outline"}
                  className="h-8"
                  onClick={() => onSelect(model)}
                >
                  {model.unlocked ? "开始使用" : "去解锁"}
                  <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
