// 在 components/ 中创建 interaction-feedback.tsx
"use client";

export const InteractionFeedback = () => {
  return (
    <>
      {/* 点击效果 */}
      <style jsx global>{`
        .cognitive-tag:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(139, 92, 246, 0.3);
        }
        
        .cognitive-tag:active {
          transform: translateY(0);
        }
      `}</style>
      
      {/* 进度条动画 */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0" 
           id="progress-indicator" />
    </>
  );
};
