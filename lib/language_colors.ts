/**
 * GitHub's own colours for the languages that show up in the repositories
 * (from github-linguist). Used only for the small dot beside a language name;
 * the name is always printed too, so colour never carries meaning alone.
 */
const LANGUAGE_COLORS: Record<string, string> = {
  C: "#555555",
  "C#": "#178600",
  "C++": "#f34b7d",
  CSS: "#563d7c",
  Dart: "#00B4AB",
  Go: "#00ADD8",
  HTML: "#e34c26",
  Java: "#b07219",
  JavaScript: "#f1e05a",
  Kotlin: "#A97BFF",
  PowerShell: "#012456",
  Python: "#3572A5",
  Rust: "#dea584",
  Shell: "#89e051",
  Swift: "#F05138",
  TeX: "#3D6117",
  TypeScript: "#3178c6",
  Vue: "#41b883",
};

export const languageColor = (language: string | null) =>
  (language && LANGUAGE_COLORS[language]) || "var(--color-grey)";
