// Smart recommendation system for matching users with thinking models
import { thinkingModels, type ThinkingModel } from "@/lib/data"

export interface UserContext {
  problemType: "decision" | "creativity" | "analysis" | "system" | "general"
  experienceLevel: "beginner" | "intermediate" | "advanced"
  timeAvailable: number // in minutes
  recentTags?: string[]
  unlockedModels?: string[]
}

interface ModelScore {
  model: ThinkingModel
  score: number
  reasons: string[]
}

// Problem type to model affinity mapping
const problemTypeAffinity: Record<string, string[]> = {
  decision: ["决策树", "OODA循环", "博弈思维"],
  creativity: ["心智模型", "横向思维", "类比推理"],
  analysis: ["第一性原理", "5Why分析", "MECE原则"],
  system: ["系统循环图", "系统思维", "反馈循环"],
  general: ["决策树", "第一性原理", "心智模型"],
}

// Time requirements for each model (in minutes)
const modelTimeRequirements: Record<string, number> = {
  决策树: 15,
  第一性原理: 30,
  系统循环图: 25,
  心智模型: 20,
  OODA循环: 10,
  横向思维: 20,
  类比推理: 15,
  "5Why分析": 15,
  MECE原则: 25,
  博弈思维: 30,
}

// Difficulty levels for experience matching
const modelDifficulty: Record<string, "beginner" | "intermediate" | "advanced"> = {
  决策树: "beginner",
  第一性原理: "intermediate",
  系统循环图: "advanced",
  心智模型: "intermediate",
  OODA循环: "beginner",
  横向思维: "intermediate",
  类比推理: "beginner",
  "5Why分析": "beginner",
  MECE原则: "intermediate",
  博弈思维: "advanced",
}

// Experience level score multipliers
const experienceMultiplier: Record<string, Record<string, number>> = {
  beginner: { beginner: 1.5, intermediate: 1.0, advanced: 0.5 },
  intermediate: { beginner: 0.8, intermediate: 1.5, advanced: 1.0 },
  advanced: { beginner: 0.5, intermediate: 1.0, advanced: 1.5 },
}

export function recommendModels(userContext: UserContext): ThinkingModel[] {
  const scores: ModelScore[] = []

  for (const model of thinkingModels) {
    let score = 0
    const reasons: string[] = []

    // 1. Problem type affinity (0-40 points)
    const affinityModels = problemTypeAffinity[userContext.problemType] || []
    if (affinityModels.includes(model.name)) {
      score += 40
      reasons.push(`适合${getProblemTypeLabel(userContext.problemType)}类问题`)
    }

    // 2. Experience level match (0-30 points)
    const difficulty = modelDifficulty[model.name] || "intermediate"
    const expMultiplier = experienceMultiplier[userContext.experienceLevel]?.[difficulty] || 1
    score += 30 * expMultiplier
    if (expMultiplier >= 1.5) {
      reasons.push(`难度匹配你的${getExperienceLabel(userContext.experienceLevel)}水平`)
    }

    // 3. Time availability (0-20 points)
    const timeRequired = modelTimeRequirements[model.name] || 20
    if (timeRequired <= userContext.timeAvailable) {
      score += 20
      reasons.push(`${timeRequired}分钟内可完成`)
    } else if (timeRequired <= userContext.timeAvailable * 1.5) {
      score += 10
      reasons.push(`需要稍多时间(${timeRequired}分钟)`)
    }

    // 4. Recent tag relevance (0-20 points)
    if (userContext.recentTags && userContext.recentTags.length > 0) {
      const matchingTags = model.relatedTags.filter((tag) => userContext.recentTags!.includes(tag))
      if (matchingTags.length > 0) {
        score += Math.min(20, matchingTags.length * 10)
        reasons.push(`与你最近探索的"${matchingTags[0]}"相关`)
      }
    }

    // 5. Unlock status bonus (0-10 points)
    if (model.unlocked) {
      score += 10
      reasons.push("已解锁，可立即使用")
    }

    // 6. Usage diversity bonus (0-10 points) - recommend less used models
    if (model.appliedCount === 0) {
      score += 10
      reasons.push("新模型，拓展你的思维工具库")
    } else if (model.appliedCount < 3) {
      score += 5
      reasons.push("值得更多练习")
    }

    scores.push({ model, score, reasons })
  }

  // Sort by score descending and return top 3-5 models
  scores.sort((a, b) => b.score - a.score)

  return scores.slice(0, Math.min(5, Math.max(3, scores.length))).map((s) => s.model)
}

export function getRecommendationReasons(model: ThinkingModel, userContext: UserContext): string[] {
  const reasons: string[] = []

  const affinityModels = problemTypeAffinity[userContext.problemType] || []
  if (affinityModels.includes(model.name)) {
    reasons.push(`最适合解决${getProblemTypeLabel(userContext.problemType)}类问题`)
  }

  const difficulty = modelDifficulty[model.name] || "intermediate"
  if (difficulty === userContext.experienceLevel) {
    reasons.push(`难度完美匹配你的当前水平`)
  }

  const timeRequired = modelTimeRequirements[model.name] || 20
  if (timeRequired <= userContext.timeAvailable) {
    reasons.push(`预计${timeRequired}分钟完成，在你的时间预算内`)
  }

  if (model.relatedTags.some((tag) => userContext.recentTags?.includes(tag))) {
    reasons.push(`与你最近的兴趣标签高度相关`)
  }

  if (!model.unlocked) {
    reasons.push(`完成挑战后解锁此模型`)
  }

  return reasons
}

function getProblemTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    decision: "决策",
    creativity: "创意",
    analysis: "分析",
    system: "系统",
    general: "综合",
  }
  return labels[type] || "综合"
}

function getExperienceLabel(level: string): string {
  const labels: Record<string, string> = {
    beginner: "入门",
    intermediate: "进阶",
    advanced: "高级",
  }
  return labels[level] || "进阶"
}

// Quick recommendation based on a single tag click
export function recommendFromTag(tagName: string): ThinkingModel | undefined {
  return thinkingModels.find((model) => model.relatedTags.includes(tagName))
}

// Get complementary models (models that work well together)
export function getComplementaryModels(modelId: string): ThinkingModel[] {
  const complementaryPairs: Record<string, string[]> = {
    m1: ["m2", "m3"], // 决策树 -> 第一性原理, 系统循环图
    m2: ["m1", "m4"], // 第一性原理 -> 决策树, 心智模型
    m3: ["m1", "m4"], // 系统循环图 -> 决策树, 心智模型
    m4: ["m2", "m3"], // 心智模型 -> 第一性原理, 系统循环图
  }

  const complementaryIds = complementaryPairs[modelId] || []
  return thinkingModels.filter((m) => complementaryIds.includes(m.id))
}
