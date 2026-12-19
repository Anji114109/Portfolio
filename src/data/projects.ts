import type { Project } from "@/types/portfolio";

export const projectsData: Project[] = [
  {
    slug: "multilingual-conference-summarizer",
    title: "Real-Time Multilingual Online Conference Summarizer",
    category: "Full Stack & AI",
    categories: ["Full Stack Development", "AI", "Speech & Language Processing"],
    filterGroups: ["All", "Full Stack", "AI & NLP"],
    featured: true,
    shortDescription:
      "An AI-powered conferencing platform that brings together live speech transcription, multilingual translation and automated meeting summaries.",
    overview:
      "A multilingual online conferencing platform designed to make meetings easier to follow across language barriers. It combines speech-to-text transcription, translation and AI-generated meeting summaries in one application.",
    techStack: [
      "React",
      "Node.js",
      "FastAPI",
      "Sherpa-ONNX",
      "NLLB-200",
      "Argos Translate",
      "MongoDB",
    ],
    features: [
      "Speech-to-text transcription",
      "Multilingual translation",
      "Automated meeting summarization",
      "Meeting documentation",
    ],
    coverImage: "/assets/projects/conference-summarizer/cover.jpg",
    coverAlt: "Real-Time Multilingual Online Conference Summarizer emblem",
    coverRole: "logo",
    screenshots: [
      {
        src: "/assets/projects/conference-summarizer/gallery-01.png",
        alt: "Conference Summarizer interface screenshot 01",
        caption: "Application view 01",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-02.png",
        alt: "Conference Summarizer interface screenshot 02",
        caption: "Application view 02",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-03.png",
        alt: "Conference Summarizer interface screenshot 03",
        caption: "Application view 03",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-04.png",
        alt: "Conference Summarizer interface screenshot 04",
        caption: "Application view 04",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-05.png",
        alt: "Conference Summarizer interface screenshot 05",
        caption: "Application view 05",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-06.png",
        alt: "Conference Summarizer interface screenshot 06",
        caption: "Application view 06",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-07.png",
        alt: "Conference Summarizer interface screenshot 07",
        caption: "Application view 07",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-08.png",
        alt: "Conference Summarizer interface screenshot 08",
        caption: "Application view 08",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-09.png",
        alt: "Conference Summarizer interface screenshot 09",
        caption: "Application view 09",
      },
      {
        src: "/assets/projects/conference-summarizer/gallery-10.png",
        alt: "Conference Summarizer interface screenshot 10",
        caption: "Application view 10",
      },
    ],
    githubUrl: "https://github.com/Anji114109/AI-based-multilingual-online-conference-platform",
  },
  {
    slug: "ai-query-tube",
    title: "AI Query Tube",
    subtitle: "Semantic YouTube Video Search using Transcripts",
    category: "Artificial Intelligence & NLP",
    categories: ["Artificial Intelligence", "NLP", "Full Stack Development"],
    filterGroups: ["All", "AI & NLP", "Full Stack"],
    featured: true,
    shortDescription:
      "A semantic YouTube search application that finds videos by understanding transcript meaning rather than relying only on titles or keywords.",
    overview:
      "AI Query Tube searches YouTube videos using the meaning of their transcripts. It extracts transcript text, converts it into semantic embeddings and ranks videos according to how closely their content matches a user query.",
    problemStatement:
      "Traditional YouTube search relies heavily on titles and metadata. This can make it difficult to find a video that discusses a specific idea when the user’s wording differs from the video title or description.",
    solution:
      "The application uses transcript-based semantic search to compare the meaning of a query with video content and return results ranked by semantic similarity.",
    techStack: [
      "MPNet",
      "NLP Embeddings",
      "Cosine Similarity",
      "Transcript Processing",
    ],
    features: [
      "Semantic, meaning-based search",
      "Transcript-driven relevance",
      "Parallel transcript processing",
      "NLP embeddings using MPNet",
      "Cosine similarity ranking",
      "In-app YouTube video playback",
      "Transcript preview toggle",
      "Cached responses for faster repeat searches",
    ],
    contributionNote:
      "Repository link points to the Anji114109 branch within a shared project repository.",
    coverImage: "/assets/projects/ai-query-tube/logo.jpg",
    coverAlt: "AI Query Tube project logo",
    coverRole: "logo",
    screenshots: [
      {
        src: "/assets/projects/ai-query-tube/gallery-01.png",
        alt: "AI Query Tube application screenshot 01",
        caption: "Application view 01",
      },
      {
        src: "/assets/projects/ai-query-tube/gallery-02.png",
        alt: "AI Query Tube application screenshot 02",
        caption: "Application view 02",
      },
      {
        src: "/assets/projects/ai-query-tube/gallery-03.png",
        alt: "AI Query Tube application screenshot 03",
        caption: "Application view 03",
      },
    ],
    githubUrl: "https://github.com/Joshika-Mentor/AI-Query-Tube/tree/Anji114109",
  },
  {
    slug: "medicine-tracker",
    title: "Medicine Tracker",
    category: "Full Stack Development",
    categories: ["Full Stack Development"],
    filterGroups: ["All", "Full Stack"],
    featured: true,
    shortDescription:
      "A MERN application for scheduling, tracking and managing medicines, with authentication and status updates.",
    overview:
      "A medicine management application that helps users organize medicine schedules and track their medicines.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    features: [
      "Medicine scheduling",
      "Medicine tracking and management",
      "User authentication",
      "Status updates",
    ],
    coverImage: "/assets/projects/medicine-tracker/logo.jpg",
    coverAlt: "Medicine Tracker project logo",
    coverRole: "logo",
    screenshots: [
      {
        src: "/assets/projects/medicine-tracker/gallery-01.png",
        alt: "Medicine Tracker application screenshot 01",
        caption: "Application view 01",
      },
      {
        src: "/assets/projects/medicine-tracker/gallery-02.png",
        alt: "Medicine Tracker application screenshot 02",
        caption: "Application view 02",
      },
      {
        src: "/assets/projects/medicine-tracker/gallery-03.png",
        alt: "Medicine Tracker application screenshot 03",
        caption: "Application view 03",
      },
      {
        src: "/assets/projects/medicine-tracker/gallery-04.png",
        alt: "Medicine Tracker application screenshot 04",
        caption: "Application view 04",
      },
      {
        src: "/assets/projects/medicine-tracker/gallery-05.png",
        alt: "Medicine Tracker application screenshot 05",
        caption: "Application view 05",
      },
      {
        src: "/assets/projects/medicine-tracker/gallery-06.png",
        alt: "Medicine Tracker application screenshot 06",
        caption: "Application view 06",
      },
    ],
    githubUrl: "https://github.com/Anji114109/Medical-Tracker",
  },
  {
    slug: "quantum-hacker-trap",
    title: "Quantum Hacker Trap",
    subtitle: "Authentication & Flow Guide",
    category: "Cybersecurity & Security Monitoring",
    categories: ["Cybersecurity", "Authentication", "Security Monitoring"],
    filterGroups: ["All", "Security", "Backend & Auth"],
    featured: true,
    shortDescription:
      "A security-focused authentication and monitoring project demonstrating risk analysis, simulated bot activity and suspicious-event monitoring.",
    overview:
      "An authentication and security-monitoring project built around different user flows, risk analysis and simulated automated activity. It includes a normal user journey, a controlled bot-simulation mode and an administrator monitoring interface.",
    techStack: ["Firebase Authentication"],
    features: [
      "Normal user registration and login using Firebase Authentication",
      "Post-login risk analysis",
      "Risk-based routing and warning states",
      "Controlled bot-simulation mode for testing",
      "Detection of unusual request patterns",
      "Security monitoring dashboard",
      "Attack-event timeline and event classification",
      "Live activity feed",
    ],
    implementationDetails: [
      "Includes a simulated bot mode, anomaly analysis workflow, and an administrator monitoring dashboard for testing and inspecting security events.",
    ],
    securityNote:
      "Designed as a controlled security-testing and monitoring demonstration.",
    coverImage: "/assets/projects/quantum-hacker-trap/logo.jpg",
    coverAlt: "Quantum Hacker Trap project logo",
    coverRole: "logo",
    githubUrl: "https://github.com/VinayKumar489/Team-HexaForce",
    screenshots: [
      {
        src: "/assets/projects/quantum-hacker-trap/gallery-01.jpg",
        alt: "Quantum Hacker Trap interface screenshot 01",
        caption: "Application view 01",
      },
      {
        src: "/assets/projects/quantum-hacker-trap/gallery-02.jpg",
        alt: "Quantum Hacker Trap interface screenshot 02",
        caption: "Application view 02",
      },
      {
        src: "/assets/projects/quantum-hacker-trap/gallery-03.jpg",
        alt: "Quantum Hacker Trap interface screenshot 03",
        caption: "Application view 03",
      },
      {
        src: "/assets/projects/quantum-hacker-trap/gallery-04.jpg",
        alt: "Quantum Hacker Trap interface screenshot 04",
        caption: "Application view 04",
      },
      {
        src: "/assets/projects/quantum-hacker-trap/gallery-05.jpg",
        alt: "Quantum Hacker Trap interface screenshot 05",
        caption: "Application view 05",
      },
      {
        src: "/assets/projects/quantum-hacker-trap/gallery-06.jpg",
        alt: "Quantum Hacker Trap interface screenshot 06",
        caption: "Application view 06",
      },
      {
        src: "/assets/projects/quantum-hacker-trap/gallery-07.jpg",
        alt: "Quantum Hacker Trap interface screenshot 07",
        caption: "Application view 07",
      },
      {
        src: "/assets/projects/quantum-hacker-trap/gallery-08.jpg",
        alt: "Quantum Hacker Trap interface screenshot 08",
        caption: "Application view 08",
      },
    ],
  },
  {
    slug: "charity-management-system",
    title: "Charity Management System",
    category: "Web Development",
    categories: ["Web Development"],
    filterGroups: ["All", "Full Stack"],
    featured: false,
    shortDescription:
      "A web application for organizing donations, beneficiaries and charity operations.",
    overview:
      "A web-based charity management application focused on organizing donation information, beneficiary records and charity operations through a centralized system.",
    techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    features: [
      "Donation management",
      "Beneficiary management",
      "Charity operations management",
    ],
    coverImage: "/assets/projects/charity-management/logo.jpg",
    coverAlt: "Charity Management System project logo",
    coverRole: "logo",
    screenshots: [
      {
        src: "/assets/projects/charity-management/gallery-01.png",
        alt: "Charity Management System screenshot 01",
        caption: "Application view 01",
      },
      {
        src: "/assets/projects/charity-management/gallery-02.png",
        alt: "Charity Management System screenshot 02",
        caption: "Application view 02",
      },
      {
        src: "/assets/projects/charity-management/gallery-03.png",
        alt: "Charity Management System screenshot 03",
        caption: "Application view 03",
      },
      {
        src: "/assets/projects/charity-management/gallery-04.png",
        alt: "Charity Management System screenshot 04",
        caption: "Application view 04",
      },
      {
        src: "/assets/projects/charity-management/gallery-05.png",
        alt: "Charity Management System screenshot 05",
        caption: "Application view 05",
      },
      {
        src: "/assets/projects/charity-management/gallery-06.png",
        alt: "Charity Management System screenshot 06",
        caption: "Application view 06",
      },
      {
        src: "/assets/projects/charity-management/gallery-07.png",
        alt: "Charity Management System screenshot 07",
        caption: "Application view 07",
      },
      {
        src: "/assets/projects/charity-management/gallery-08.png",
        alt: "Charity Management System screenshot 08",
        caption: "Application view 08",
      },
      {
        src: "/assets/projects/charity-management/gallery-09.png",
        alt: "Charity Management System screenshot 09",
        caption: "Application view 09",
      },
      {
        src: "/assets/projects/charity-management/gallery-10.png",
        alt: "Charity Management System screenshot 10",
        caption: "Application view 10",
      },
    ],
    githubUrl: "https://github.com/Anji114109/Charity-Management",
  },
  {
    slug: "mini-jwt-authentication-system",
    title: "Mini JWT Authentication System",
    category: "Backend Development & Authentication",
    categories: ["Backend Development", "Authentication"],
    filterGroups: ["All", "Backend & Auth"],
    featured: false,
    shortDescription:
      "A lightweight authentication project demonstrating JWT-based login and protected routes.",
    overview:
      "A small authentication system built to demonstrate token-based authentication and access control for protected application routes.",
    techStack: ["Node.js", "Express.js", "JWT", "MongoDB"],
    features: [
      "JWT-based authentication",
      "Login flow",
      "Protected routes",
    ],
    coverImage: "/assets/projects/mini-jwt-auth/logo.jpg",
    coverAlt: "Mini JWT Authentication System project logo",
    coverRole: "logo",
    screenshots: [
      {
        src: "/assets/projects/mini-jwt-auth/gallery-01.png",
        alt: "Mini JWT Authentication System screenshot 01",
        caption: "Application view 01",
      },
      {
        src: "/assets/projects/mini-jwt-auth/gallery-02.png",
        alt: "Mini JWT Authentication System screenshot 02",
        caption: "Application view 02",
      },
      {
        src: "/assets/projects/mini-jwt-auth/gallery-03.png",
        alt: "Mini JWT Authentication System screenshot 03",
        caption: "Application view 03",
      },
    ],
    githubUrl: "https://github.com/Anji114109/mini-jwt-auth-system",
  },
];
