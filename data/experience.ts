import type { WorkExperience, Education } from "@/types";

// Update these with your actual work history and education details
export const WORK_EXPERIENCE: WorkExperience[] = [
  // {
  //   title: "Full Stack Developer",
  //   company: "Your Company Name",
  //   location: "Bangkok, Thailand",
  //   startDate: "Jun 2024",
  //   endDate: "Present",
  //   employmentType: "Full-time",
  //   description: [
  //     "Developed and maintained full-stack web applications using React, Next.js, and NestJS",
  //     "Designed and built RESTful APIs integrated with PostgreSQL and Prisma ORM",
  //     "Collaborated with cross-functional teams using Agile Scrum, delivering features on schedule",
  //     "Implemented JWT authentication, role-based access control, and API input validation",
  //   ],
  //   techStack: ["React.js", "Next.js", "NestJS", "PostgreSQL", "TypeScript", "Docker"],
  // },
  {
    title: "Frontend Developer Intern",
    company: "Synergy Global Network Co., Ltd.",
    location: "Bangkok, Thailand",
    startDate: "Nov 2025",
    endDate: "Mar 2026 ( 4 Month )",
    employmentType: "Internship",
    description: [
      "Developed and maintained responsive web applications using Next.js and TypeScript, delivering new features and enhancing existing functionality",
      "Integrated RESTful APIs and contributed to backend development using Node.js and NestJS",
      "Optimized database queries and performed CRUD operations to improve application performance and data integrity.",
      "Worked in an Agile Scrum environment, participating in backlog grooming, daily stand-ups, sprint reviews, and retrospectives.",
    ],
    techStack: ["Next.js", "NestJS", "Node.js", "TypeScript", "PostgreSQL", "TypeORM", "Docker"],
  },
];

export const EDUCATION: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Rajamangala University of Technology Suvarnabhumi",
    location: "Nonthaburi, Thailand",
    startDate: "2022",
    endDate: "2026 ",
    gpa: "2.77 / 4.00",
    highlights: [
      "Relevant Coursework: Data Structures & Algorithms, Database Systems, Software Engineering, Web Development",
      "Academic Project: Developed an AI-powered Smart Car Parking Management System using Flask, MySQL, Raspberry Pi, ESP32, and automatic license plate recognition",
    ],
  },
];
