import type { SkillCategory } from "@/types";

export const SKILLS: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "jQuery"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "NestJS", "PHP", "Flask", "RESTful APIs", "Prisma ORM", "TypeORM", "JWT"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "GitLab", "Docker", "CI/CD", "MinIO", "TanStack Query", "Postman", "DBeaver", "VS Code", "Sourcetree"],
  },
  {
    category: "Testing",
    skills: ["API Testing (Postman)", "Manual Testing", "Debugging"],
  },
  {
    category: "Other",
    skills: ["Agile Scrum", "Object-Oriented Programming (OOP)", "MVC Architecture", "Responsive Design", "RESTful API Design", "Data Validation", "API Integration"],
  },
];
