import type { CertificationItem, EducationItem } from "@/types/portfolio";

export const educationData: EducationItem[] = [
  {
    id: "edu-btech",
    institution: "Sagi Ramakrishnam Raju Engineering College, Bhimavaram",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    duration: "2022 – 2026",
    result: "CGPA: 8.34",
  },
  {
    id: "edu-intermediate",
    institution: "Sri Saraswathi Junior College, Ongole",
    degree: "Intermediate (M.P.C.)",
    duration: "2020 – 2022",
    result: "96%",
  },
  {
    id: "edu-ssc",
    institution: "S S UN Aided High School, Tallur",
    degree: "Secondary School (Class X)",
    duration: "2019 – 2020",
    result: "100%",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    id: "cert-udemy-genai",
    title: "Gen AI",
    issuer: "Udemy",
    credentialUrl: "/assets/certificates/udemy-gen-ai.pdf",
  },
  {
    id: "cert-cisco-java",
    title: "Java Programming",
    issuer: "Cisco",
    credentialUrl: "/assets/certificates/cisco-java-programming.pdf",
  },
  {
    id: "cert-cognitive-sql",
    title: "SQL",
    issuer: "Cognitive Class",
    credentialUrl: "/assets/certificates/cognitive-class-sql.pdf",
  },
  {
    id: "cert-eduskills-web",
    title: "Web Development",
    issuer: "EduSkills",
    credentialUrl: "/assets/certificates/eduskills-web-development.pdf",
  },
  {
    id: "cert-eduskills-java-fs",
    title: "Java Full Stack Development",
    issuer: "EduSkills",
    credentialUrl: "/assets/certificates/eduskills-java-full-stack.pdf",
  },
  {
    id: "cert-great-learning-python",
    title: "Python",
    issuer: "Great Learning",
    credentialUrl: "/assets/certificates/great-learning-python.pdf",
  },
];
