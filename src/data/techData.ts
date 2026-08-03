export type TechCategory = "main" | "other" | "tools";

export interface TechInfo {
  id: string;
  name: string;
  color: string;
  category: TechCategory;
}

export interface TechGroup {
  category: TechCategory;
  title: string;
}

export const TECH_GROUPS: TechGroup[] = [
  { category: "main", title: "Stack principal" },
  { category: "other", title: "Otras tecnologías" },
  { category: "tools", title: "Herramientas" },
];

export const TECH_DATA: TechInfo[] = [
  { id: "react", name: "React", color: "#58C4DC", category: "main" },
  { id: "nextjs", name: "Next.js", color: "#FFFFFF", category: "main" },
  { id: "astro", name: "Astro", color: "#D83333", category: "main" },
  { id: "typescript", name: "TypeScript", color: "#3178C6", category: "main" },
  { id: "nodejs", name: "Node.js", color: "#539E43", category: "main" },
  { id: "postgresql", name: "PostgreSQL", color: "#336791", category: "main" },
  { id: "python", name: "Python", color: "#3776AB", category: "other" },
  { id: "fastapi", name: "FastAPI", color: "#009688", category: "other" },
  { id: "java", name: "Java", color: "#EA2D2E", category: "other" },
  { id: "spring", name: "Spring Boot", color: "#6DB33F", category: "other" },
  { id: "graphql", name: "GraphQL", color: "#E10098", category: "other" },
  { id: "swagger", name: "Swagger/OpenAPI", color: "#85EA2D", category: "other" },
  { id: "git", name: "Git", color: "#DE4C36", category: "tools" },
  { id: "github", name: "GitHub", color: "#FFFFFF", category: "tools" },
  { id: "docker", name: "Docker", color: "#2496ED", category: "tools" },
  {
    id: "githubactions",
    name: "GitHub Actions (CI/CD)",
    color: "#2088FF",
    category: "tools",
  },
  { id: "opencode", name: "OpenCode", color: "#2DB47D", category: "tools" },
];
