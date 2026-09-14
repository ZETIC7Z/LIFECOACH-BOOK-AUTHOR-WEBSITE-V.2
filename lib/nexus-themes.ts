export interface NexusTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  filter: string;
  accent: string;
  fireflyGlow: string;
  category: string;
}

export const NEXUS_THEMES: NexusTheme[] = [
  // 1. Pink (Default)
  {
    id: "pink",
    name: "Pink",
    primary: "#e964e9",
    secondary: "#906788",
    filter: "hue-rotate(0deg) saturate(1.2)",
    accent: "#f472b6",
    fireflyGlow: "#f472b6",
    category: "Vibrant",
  },
  // 2. Teal
  {
    id: "teal",
    name: "Teal",
    primary: "#5dae8b",
    secondary: "#677c90",
    filter: "hue-rotate(140deg) saturate(1.4)",
    accent: "#2dd4bf",
    fireflyGlow: "#2dd4bf",
    category: "Nature",
  },
  // 3. Blue
  {
    id: "blue",
    name: "Blue",
    primary: "#4681ff",
    secondary: "#756790",
    filter: "hue-rotate(200deg) saturate(1.4)",
    accent: "#60a5fa",
    fireflyGlow: "#60a5fa",
    category: "Vibrant",
  },
  // 4. Green
  {
    id: "green",
    name: "Green",
    primary: "#62ae5d",
    secondary: "#689067",
    filter: "hue-rotate(90deg) saturate(1.3)",
    accent: "#4ade80",
    fireflyGlow: "#4ade80",
    category: "Nature",
  },
  // 5. Red
  {
    id: "red",
    name: "Red",
    primary: "#ea5b5e",
    secondary: "#9c605c",
    filter: "hue-rotate(330deg) saturate(1.5)",
    accent: "#f87171",
    fireflyGlow: "#f87171",
    category: "Vibrant",
  },
  // 6. Autumn
  {
    id: "autumn",
    name: "Autumn",
    primary: "#ea580c",
    secondary: "#f97316",
    filter: "hue-rotate(25deg) saturate(1.5) brightness(1.05)",
    accent: "#fb923c",
    fireflyGlow: "#fb923c",
    category: "Nature",
  },
  // 7. Frost
  {
    id: "frost",
    name: "Frost",
    primary: "#38bdf8",
    secondary: "#7dd3fc",
    filter: "hue-rotate(185deg) saturate(1.3) brightness(1.1)",
    accent: "#38bdf8",
    fireflyGlow: "#38bdf8",
    category: "Nature",
  },
  // 8. Forest
  {
    id: "forest",
    name: "Forest",
    primary: "#10b981",
    secondary: "#059669",
    filter: "hue-rotate(110deg) saturate(1.4)",
    accent: "#34d399",
    fireflyGlow: "#34d399",
    category: "Nature",
  },
  // 9. Mocha
  {
    id: "mocha",
    name: "Mocha",
    primary: "#b1853f",
    secondary: "#907d67",
    filter: "hue-rotate(45deg) saturate(1.2) brightness(1.05)",
    accent: "#fbbf24",
    fireflyGlow: "#fbbf24",
    category: "Warm",
  },
  // 10. Grape
  {
    id: "grape",
    name: "Grape",
    primary: "#825eff",
    secondary: "#7555a8",
    filter: "hue-rotate(260deg) saturate(1.4)",
    accent: "#c084fc",
    fireflyGlow: "#c084fc",
    category: "Vibrant",
  },
  // 11. Noir
  {
    id: "noir",
    name: "Noir",
    primary: "#dedede",
    secondary: "#71717a",
    filter: "grayscale(100%) brightness(1.15)",
    accent: "#e4e4e7",
    fireflyGlow: "#e4e4e7",
    category: "Monochrome",
  },
  // 12. Ember
  {
    id: "ember",
    name: "Ember",
    primary: "#ef4444",
    secondary: "#8e2020",
    filter: "hue-rotate(345deg) saturate(1.6) brightness(1.05)",
    accent: "#f87171",
    fireflyGlow: "#f87171",
    category: "Warm",
  },
  // 13. Acid
  {
    id: "acid",
    name: "Acid",
    primary: "#84cc16",
    secondary: "#1f6e1f",
    filter: "hue-rotate(75deg) saturate(1.8)",
    accent: "#a3e635",
    fireflyGlow: "#a3e635",
    category: "Vibrant",
  },
  // 14. Spark
  {
    id: "spark",
    name: "Spark",
    primary: "#e0ac0d",
    secondary: "#fbbf24",
    filter: "hue-rotate(50deg) saturate(1.5) brightness(1.15)",
    accent: "#facc15",
    fireflyGlow: "#facc15",
    category: "Warm",
  },
  // 15. Cobalt
  {
    id: "cobalt",
    name: "Cobalt",
    primary: "#0099cc",
    secondary: "#06b6d4",
    filter: "hue-rotate(190deg) saturate(1.6)",
    accent: "#22d3ee",
    fireflyGlow: "#22d3ee",
    category: "Vibrant",
  },
  // 16. Classic
  {
    id: "classic",
    name: "Classic",
    primary: "#6366f1",
    secondary: "#818cf8",
    filter: "hue-rotate(225deg) saturate(1.3)",
    accent: "#818cf8",
    fireflyGlow: "#818cf8",
    category: "Vibrant",
  },
  // 17. Popsicle
  {
    id: "popsicle",
    name: "Popsicle",
    primary: "#38bdf8",
    secondary: "#fb923c",
    filter: "hue-rotate(15deg) saturate(1.4)",
    accent: "#38bdf8",
    fireflyGlow: "#fb923c",
    category: "Duo Tone",
  },
  // 18. Spiderman
  {
    id: "spiderman",
    name: "Spiderman",
    primary: "#ef4444",
    secondary: "#3b82f6",
    filter: "hue-rotate(340deg) saturate(1.5)",
    accent: "#ef4444",
    fireflyGlow: "#3b82f6",
    category: "Duo Tone",
  },
  // 19. Hulk
  {
    id: "hulk",
    name: "Hulk",
    primary: "#a855f7",
    secondary: "#22c55e",
    filter: "hue-rotate(280deg) saturate(1.4)",
    accent: "#a855f7",
    fireflyGlow: "#22c55e",
    category: "Duo Tone",
  },
  // 20. Wolverine
  {
    id: "wolverine",
    name: "Wolverine",
    primary: "#1d4ed8",
    secondary: "#eab308",
    filter: "hue-rotate(215deg) saturate(1.5)",
    accent: "#eab308",
    fireflyGlow: "#eab308",
    category: "Duo Tone",
  },
  // 21. Christmas
  {
    id: "christmas",
    name: "Christmas",
    primary: "#dc2626",
    secondary: "#16a34a",
    filter: "hue-rotate(350deg) saturate(1.4)",
    accent: "#dc2626",
    fireflyGlow: "#16a34a",
    category: "Duo Tone",
  },
  // 22. Gray
  {
    id: "gray",
    name: "Gray",
    primary: "#94a3b8",
    secondary: "#64748b",
    filter: "saturate(0.5) brightness(1.1)",
    accent: "#cbd5e1",
    fireflyGlow: "#cbd5e1",
    category: "Monochrome",
  },
];
