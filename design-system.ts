// styles/design-system.ts

const colors = {
  primary: "#8B5CF6",
  secondary: "#06B6D4",
  accent: "#F59E0B",
  background: "#121212",
  cardBackground: "#1E1E2E",
  textColor: "#FFFFFF",
}

const typography = {
  h1: "text-3xl font-bold text-primary",
  h2: "text-2xl font-semibold text-primary",
  h3: "text-xl font-semibold text-primary",
  p: "text-base text-white",
}

const buttonStyles = {
  primary: "bg-primary text-white font-semibold py-2 px-4 rounded transition-colors",
  secondary: "bg-secondary text-white font-semibold py-2 px-4 rounded transition-colors",
  danger: "bg-red-600 text-white font-semibold py-2 px-4 rounded transition-colors",
}

const cardStyles = "bg-card-background p-4 rounded-lg shadow-lg transition-transform"

export { colors, typography, buttonStyles, cardStyles }
