"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { thinkingModels, achievements, type ThinkingModel, type Achievement } from "@/lib/data"

interface UserProgress {
  clickedTags: Record<string, number>
  completedChallenges: string[]
  unlockedModels: string[]
  earnedAchievements: string[]
  cognitiveEnergy: number
  currentDepthLevel: number
}

interface AppContextType {
  progress: UserProgress
  models: ThinkingModel[]
  badges: Achievement[]
  selectedTag: string | null
  setSelectedTag: (tag: string | null) => void
  clickTag: (tagName: string) => void
  completeChallenge: (challengeId: string) => void
  unlockModel: (modelId: string) => void
  showMirrorModal: boolean
  setShowMirrorModal: (show: boolean) => void
  mirrorContent: MirrorContent | null
  setMirrorContent: (content: MirrorContent | null) => void
}

interface MirrorContent {
  strength: string
  perspective: string
  invitation: string
  nextAction: string
}

const defaultProgress: UserProgress = {
  clickedTags: {},
  completedChallenges: [],
  unlockedModels: ["m1", "m2"],
  earnedAchievements: ["a1", "a2"],
  cognitiveEnergy: 45,
  currentDepthLevel: 1,
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [showMirrorModal, setShowMirrorModal] = useState(false)
  const [mirrorContent, setMirrorContent] = useState<MirrorContent | null>(null)

  const models = thinkingModels.map((m) => ({
    ...m,
    unlocked: progress.unlockedModels.includes(m.id),
  }))

  const badges = achievements.filter((a) => progress.earnedAchievements.includes(a.id))

  const clickTag = (tagName: string) => {
    setProgress((prev) => {
      const newClickedTags = { ...prev.clickedTags }
      newClickedTags[tagName] = (newClickedTags[tagName] || 0) + 1

      // Update depth level if tag clicked 3+ times
      const maxClicks = Math.max(...Object.values(newClickedTags))
      const newDepthLevel = maxClicks >= 3 ? 2 : 1

      return {
        ...prev,
        clickedTags: newClickedTags,
        currentDepthLevel: newDepthLevel,
      }
    })
    setSelectedTag(tagName)
  }

  const completeChallenge = (challengeId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedChallenges: [...prev.completedChallenges, challengeId],
      cognitiveEnergy: Math.min(100, prev.cognitiveEnergy + 10),
    }))
  }

  const unlockModel = (modelId: string) => {
    setProgress((prev) => ({
      ...prev,
      unlockedModels: [...prev.unlockedModels, modelId],
    }))
  }

  return (
    <AppContext.Provider
      value={{
        progress,
        models,
        badges,
        selectedTag,
        setSelectedTag,
        clickTag,
        completeChallenge,
        unlockModel,
        showMirrorModal,
        setShowMirrorModal,
        mirrorContent,
        setMirrorContent,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
