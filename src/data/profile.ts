import type { ProfileData } from "@/types/portfolio";

export const profileData: ProfileData = {
  brandMark: "AR",
  brandTitle: "Anji Reddy Ambati",
  name: "Anji Reddy Ambati",
  roleLabel: "Full Stack Developer | Artificial Intelligence Enthusiast",
  availabilityLabel: "Computer Science & Engineering · 2022–2026",
  locationLabel: "Mundlamuru, Prakasam, Andhra Pradesh, India",
  heroHeadline:
    "Full Stack Developer & Artificial Intelligence Enthusiast.",
  heroSubheadline:
    "Building scalable web applications and AI-powered solutions with a passion for creating impactful digital experiences.",
  primaryCtaLabel: "Explore Projects",
  primaryCtaHref: "#projects",
  secondaryCtaLabel: "Get in Touch",
  secondaryCtaHref: "#contact",
  email: "ambatianjireddy326@gmail.com",
  phone: "+91 9346641922",
  resumeUrl: "/assets/resume/anji-reddy-ambati-resume.pdf",
  resumeLabel: "Resume (PDF)",
  portrait: {
    src: "/assets/profile/anji-reddy-portrait-updated.png",
    alt: "Portrait of Anji Reddy Ambati",
    mode: "cover",
    aspectRatio: "4/5",
    isPlaceholder: false,
  },
  about: {
    eyebrow: "01 / About",
    heading: "Taking ideas from early concept to clear, maintainable software.",
    lead: "I am a Computer Science and Engineering graduate who enjoys building full-stack applications and exploring how AI can make software more useful.",
    paragraphs: [
      "I have worked with technologies including the MERN stack, Java, React and machine learning, and I enjoy taking an idea from an early concept through to a working application.",
      "I like solving practical problems, learning new tools and writing code that is clear and maintainable. I am looking forward to joining a team where I can contribute as a developer, keep learning and build products that make a meaningful difference.",
    ],
    pillars: [
      {
        id: "fullstack",
        index: "01",
        title: "Full-Stack Web Engineering",
        summary:
          "Developing responsive interfaces, REST APIs, authentication flows, and database-backed applications using the MERN stack and web technologies.",
        tags: ["React.js", "Node.js", "MongoDB"],
      },
      {
        id: "ai-ml",
        index: "02",
        title: "AI & Machine Learning",
        summary:
          "Applying data preprocessing, feature selection, classification, and visualization with Python, NumPy, Pandas, Scikit-learn, and Matplotlib.",
        tags: ["Machine Learning", "Scikit-learn", "Python"],
      },
      {
        id: "nlp-speech",
        index: "03",
        title: "Applied Language & Security Systems",
        summary:
          "Building practical applications spanning semantic transcript search, multilingual speech processing, and authentication risk monitoring.",
        tags: ["NLP", "Speech Processing", "Auth"],
      },
    ],
    highlights: [
      { label: "Degree", value: "B.Tech in CSE (2022–2026)" },
      { label: "Core Focus", value: "Full Stack & Applied AI" },
      { label: "Location", value: "Prakasam, Andhra Pradesh, India" },
    ],
  },
  contact: {
    eyebrow: "06 / Contact",
    heading: "Let’s connect on engineering opportunities and software projects.",
    description:
      "Reach out directly by email or phone, or connect across GitHub, LinkedIn, and coding profiles.",
    formEnabled: true,
  },
  footer: {
    tagline:
      "Full Stack Developer and Artificial Intelligence Enthusiast based in Andhra Pradesh, India.",
    copyrightOwner: "Anji Reddy Ambati",
  },
};
