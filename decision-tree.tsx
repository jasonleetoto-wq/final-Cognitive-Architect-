"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronRight } from "lucide-react"

interface TreeNode {
  id: string
  question: string
  yes?: TreeNode
  no?: TreeNode
  result?: string
  resultType?: "success" | "caution" | "danger"
}

const decisionTreeData: TreeNode = {
  id: "root",
  question: "我方阵容有团战优势吗？",
  yes: {
    id: "y1",
    question: "敌方关键技能在CD中吗？",
    yes: {
      id: "y1y",
      question: "能获取大龙/远古龙吗？",
      yes: {
        id: "y1yy",
        result: "立即开团",
        resultType: "success",
      },
      no: {
        id: "y1yn",
        result: "推进建立视野优势",
        resultType: "caution",
      },
    },
    no: {
      id: "y1n",
      result: "等待技能CD后再开",
      resultType: "caution",
    },
  },
  no: {
    id: "n1",
    question: "能安全撤退吗？",
    yes: {
      id: "n1y",
      result: "避免正面交战，寻找侧翼机会",
      resultType: "caution",
    },
    no: {
      id: "n1n",
      result: "集中保护C位，防守为主",
      resultType: "danger",
    },
  },
}

function TreeNodeComponent({
  node,
  depth = 0,
  path = [],
}: {
  node: TreeNode
  depth?: number
  path?: string[]
}) {
  const [expanded, setExpanded] = useState(depth < 2)
  const [selectedPath, setSelectedPath] = useState<string | null>(null)

  const hasChildren = node.yes || node.no

  const handleSelect = (choice: "yes" | "no") => {
    setSelectedPath(choice)
    setExpanded(true)
  }

  return (
    <div className={cn("relative", depth > 0 && "ml-4 border-l border-[#374151] pl-4")}>
      {node.result ? (
        <div
          className={cn(
            "rounded-lg p-3",
            node.resultType === "success" && "bg-emerald-500/20 border border-emerald-500/50",
            node.resultType === "caution" && "bg-amber-500/20 border border-amber-500/50",
            node.resultType === "danger" && "bg-red-500/20 border border-red-500/50",
          )}
        >
          <span
            className={cn(
              "text-sm font-medium",
              node.resultType === "success" && "text-emerald-400",
              node.resultType === "caution" && "text-amber-400",
              node.resultType === "danger" && "text-red-400",
            )}
          >
            {node.result}
          </span>
        </div>
      ) : (
        <div className="space-y-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex w-full items-center gap-2 rounded-lg bg-[#1F2937] p-3 text-left transition-all hover:bg-[#374151]"
          >
            {hasChildren &&
              (expanded ? (
                <ChevronDown className="h-4 w-4 text-[#8B5CF6]" />
              ) : (
                <ChevronRight className="h-4 w-4 text-[#8B5CF6]" />
              ))}
            <span className="text-sm font-medium text-white">{node.question}</span>
          </button>

          {expanded && hasChildren && (
            <div className="ml-2 flex gap-2">
              <button
                onClick={() => handleSelect("yes")}
                className={cn(
                  "flex-1 rounded-lg border p-2 text-xs font-medium transition-all",
                  selectedPath === "yes"
                    ? "border-emerald-500 bg-emerald-500/20 text-emerald-400"
                    : "border-[#374151] text-gray-400 hover:border-emerald-500/50 hover:text-emerald-400",
                )}
              >
                是
              </button>
              <button
                onClick={() => handleSelect("no")}
                className={cn(
                  "flex-1 rounded-lg border p-2 text-xs font-medium transition-all",
                  selectedPath === "no"
                    ? "border-red-500 bg-red-500/20 text-red-400"
                    : "border-[#374151] text-gray-400 hover:border-red-500/50 hover:text-red-400",
                )}
              >
                否
              </button>
            </div>
          )}

          {expanded && selectedPath === "yes" && node.yes && (
            <TreeNodeComponent node={node.yes} depth={depth + 1} path={[...path, "yes"]} />
          )}
          {expanded && selectedPath === "no" && node.no && (
            <TreeNodeComponent node={node.no} depth={depth + 1} path={[...path, "no"]} />
          )}
        </div>
      )}
    </div>
  )
}

export function DecisionTree() {
  return (
    <div className="rounded-xl bg-[#111827] p-4">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-2xl">🌳</span>
        <h3 className="font-semibold text-white">决策树可视化</h3>
      </div>
      <p className="mb-4 text-sm text-gray-400">点击问题展开分支，选择"是"或"否"来探索决策路径</p>
      <TreeNodeComponent node={decisionTreeData} />
    </div>
  )
}
