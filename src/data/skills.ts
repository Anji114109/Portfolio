import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-languages",
    index: "01",
    title: "Programming Languages",
    icon: "code",
    items: [
      { name: "Java", icon: "code" },
      { name: "C", icon: "terminal" },
      { name: "C++", icon: "braces" },
    ],
  },
  {
    id: "frontend-development",
    index: "02",
    title: "Frontend Development",
    icon: "layers",
    items: [
      { name: "HTML5", icon: "code" },
      { name: "CSS3", icon: "layers" },
      { name: "JavaScript", icon: "braces" },
      { name: "React.js", icon: "workflow" },
    ],
  },
  {
    id: "backend-development",
    index: "03",
    title: "Backend Development",
    icon: "terminal",
    items: [{ name: "Node.js", icon: "terminal" }],
  },
  {
    id: "databases",
    index: "04",
    title: "Databases",
    icon: "database",
    items: [
      { name: "MongoDB", icon: "database" },
      { name: "SQL", icon: "database" },
    ],
  },
  {
    id: "ai-ml",
    index: "05",
    title: "Artificial Intelligence & Machine Learning",
    icon: "cpu",
    items: [
      { name: "Machine Learning", icon: "cpu" },
      { name: "NumPy", icon: "braces" },
      { name: "Pandas", icon: "database" },
      { name: "Scikit-learn", icon: "sparkles" },
      { name: "Matplotlib", icon: "gauge" },
    ],
  },
  {
    id: "web-technologies",
    index: "06",
    title: "Web Technologies",
    icon: "network",
    items: [
      { name: "MERN Stack", icon: "layers" },
      { name: "REST APIs", icon: "network" },
      { name: "CRUD Operations", icon: "workflow" },
    ],
  },
  {
    id: "development-tools",
    index: "07",
    title: "Development Tools",
    icon: "workflow",
    items: [
      { name: "Visual Studio Code", icon: "code" },
      { name: "GitHub", icon: "network" },
      { name: "Google Colab", icon: "cloud" },
      { name: "Jupyter Notebook", icon: "terminal" },
    ],
  },
  {
    id: "additional-skills",
    index: "08",
    title: "Additional Skills",
    icon: "sparkles",
    items: [
      { name: "Responsive Web Design", icon: "layers" },
      { name: "User Authentication", icon: "shield" },
      { name: "Problem Solving", icon: "sparkles" },
      { name: "Data Preprocessing", icon: "workflow" },
      { name: "Data Visualization", icon: "gauge" },
    ],
  },
];
