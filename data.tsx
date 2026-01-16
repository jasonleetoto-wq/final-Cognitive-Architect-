// Mock data for Cognitive Architect prototype

export interface VideoCard {
  id: string
  title: string
  thumbnail: string
  tags: Tag[]
  category: string
  depthLevel: number
}

export interface Tag {
  id: string
  name: string
  category: "decision" | "creativity" | "analysis" | "system"
}

export interface ThinkingModel {
  id: string
  name: string
  icon: string
  description: string
  appliedCount: number
  unlocked: boolean
  relatedTags: string[]
}

export interface Achievement {
  id: string
  name: string
  icon: string
  description: string
  earnedAt: string
}

export interface Challenge {
  id: string
  title: string
  description: string
  modelRequired: string
  reward: number
  isEnterprise: boolean
  author: string
  steps: string[]
}

export const videoCards: VideoCard[] = [
  {
    id: "1",
    title: "《英雄联盟》职业选手的瞬间决断",
    thumbnail: "/esports-gaming-league-of-legends-pro-player-making.jpg",
    tags: [
      { id: "t1", name: "多线运营", category: "system" },
      { id: "t2", name: "风险计算", category: "decision" },
      { id: "t3", name: "压力决策", category: "decision" },
    ],
    category: "电竞决策",
    depthLevel: 1,
  },
  {
    id: "2",
    title: "如何为一首Lo-Fi歌曲寻找'灵魂'采样",
    thumbnail: "/music-producer-lofi-beats-sampling-vinyl-records-s.jpg",
    tags: [
      { id: "t4", name: "模式识别", category: "analysis" },
      { id: "t5", name: "情感共鸣", category: "creativity" },
      { id: "t6", name: "跨界联想", category: "creativity" },
    ],
    category: "音乐制作",
    depthLevel: 1,
  },
  {
    id: "3",
    title: "从3小时素材到3分钟爆款：节奏的秘密",
    thumbnail: "/video-editing-timeline-vlog-creator-editing-workfl.jpg",
    tags: [
      { id: "t7", name: "叙事结构", category: "analysis" },
      { id: "t8", name: "注意力引导", category: "system" },
      { id: "t9", name: "减法艺术", category: "creativity" },
    ],
    category: "VLOG剪辑",
    depthLevel: 1,
  },
]

export const thinkingModels: ThinkingModel[] = [
  {
    id: "m1",
    name: "决策树",
    icon: "🌳",
    description: "通过分支逻辑可视化决策路径，权衡每个选择的风险与回报",
    appliedCount: 3,
    unlocked: true,
    relatedTags: ["风险计算", "压力决策", "多线运营"],
  },
  {
    id: "m2",
    name: "第一性原理",
    icon: "🔬",
    description: "回归事物本质，从基础假设开始重新构建认知",
    appliedCount: 2,
    unlocked: true,
    relatedTags: ["模式识别", "叙事结构"],
  },
  {
    id: "m3",
    name: "系统循环图",
    icon: "🔄",
    description: "识别系统中的反馈循环，理解复杂系统的动态行为",
    appliedCount: 0,
    unlocked: false,
    relatedTags: ["注意力引导", "多线运营"],
  },
  {
    id: "m4",
    name: "心智模型",
    icon: "🧠",
    description: "构建对世界运作方式的内部表征，指导决策与预测",
    appliedCount: 0,
    unlocked: false,
    relatedTags: ["情感共鸣", "跨界联想"],
  },
]

export const achievements: Achievement[] = [
  {
    id: "a1",
    name: "迁移学徒",
    icon: "🎓",
    description: "首次完成跨领域知识迁移",
    earnedAt: "2024-01-15",
  },
  {
    id: "a2",
    name: "深度思考者",
    icon: "💭",
    description: "连续完成3次深度分析",
    earnedAt: "2024-01-20",
  },
]

export const challenges: Challenge[] = [
  {
    id: "c1",
    title: "用'第一性原理'拆解：为什么你总是迟到？",
    description: "通过回归本质，找出迟到的真正原因，并设计一个系统性解决方案",
    modelRequired: "第一性原理",
    reward: 0,
    isEnterprise: false,
    author: "系统推荐",
    steps: [
      "列出你认为迟到的所有原因",
      "对每个原因追问：这是真正的原因吗？",
      "找到最底层的1-2个核心原因",
      "设计针对核心原因的解决方案",
      "制定执行计划和检验标准",
    ],
  },
  {
    id: "c2",
    title: "用系统循环图分析我的咖啡消费习惯",
    description: "找出咖啡消费与工作效率、睡眠质量之间的反馈循环",
    modelRequired: "系统循环图",
    reward: 5,
    isEnterprise: false,
    author: "@咖啡因依赖者",
    steps: [
      "画出咖啡消费量节点",
      "连接相关因素：精力、睡眠、工作压力",
      "标记正向和负向反馈",
      "识别增强循环和平衡循环",
      "提出干预点建议",
    ],
  },
  {
    id: "c3",
    title: "为我们的新功能起名",
    description: "运用心智模型能力，为我们的AI写作助手功能设计一个令人印象深刻的名称",
    modelRequired: "心智模型",
    reward: 200,
    isEnterprise: true,
    author: "TechCorp Inc.",
    steps: [
      "理解目标用户的心智模型",
      "分析竞品命名策略",
      "生成20个候选名称",
      "用心智模型框架评估每个名称",
      "提交最终3个推荐名称及理由",
    ],
  },
]

export const tagModelRelations: Record<string, { model: string; insight: string }> = {
  风险计算: {
    model: "决策树",
    insight: "你在游戏中权衡Gank与发育的直觉，与商业中的'风险回报决策树'同源。",
  },
  压力决策: {
    model: "决策树",
    insight: "在高压环境下快速做出最优选择，是决策树思维的实战应用。",
  },
  模式识别: {
    model: "第一性原理",
    insight: "你识别音乐情感模式的能力，正是第一性原理思维的艺术表达。",
  },
  叙事结构: {
    model: "第一性原理",
    insight: "拆解故事结构的能力，与商业问题分解使用相同的底层思维。",
  },
  多线运营: {
    model: "系统循环图",
    insight: "同时管理多条战线，你已经在实践系统思维了。",
  },
  注意力引导: {
    model: "系统循环图",
    insight: "控制观众注意力的技巧，是对系统反馈循环的直觉运用。",
  },
  情感共鸣: {
    model: "心智模型",
    insight: "让听众产生共鸣，说明你善于理解他人的心智模型。",
  },
  跨界联想: {
    model: "心智模型",
    insight: "跨领域寻找灵感的能力，是心智模型迁移的高级应用。",
  },
  减法艺术: {
    model: "第一性原理",
    insight: "懂得什么该删除，说明你能识别事物的本质。",
  },
}
