// components/theme-toggle.tsx
"use client";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);
  
  return (
    <button 
      onClick={() => {
        setIsDark(!isDark);
        document.documentElement.classList.toggle('dark');
      }}
      className="p-2 rounded-full bg-card"
    >
      {isDark ? '🌙' : '☀️'}
    </button>
  );
};
