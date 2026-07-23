export type CaseStudy = {
  overview: string;       // Detailed overview for the case study page
  problem: string;        // The challenge this project solved
  solution: string;       // How it was approached/solved
  keyFeatures: string[]; // Feature bullet points
  lessons?: string;       // What was learned
};

export type Project = {
  title: string;
  slug: string;
  description: string;
  url: string;
  github?: string;
  image: string;
  techStack: string[];
  role: string;
  featured: boolean;
  year: number;
  caseStudy?: CaseStudy;
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export type Social = {
  label: string;
  href: string;
  icon: string;
};

export type WorkExperience = {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  employmentType: "Full-time" | "Part-time" | "Internship" | "Contract";
  description: string[];
  techStack?: string[];
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  highlights?: string[];
};
