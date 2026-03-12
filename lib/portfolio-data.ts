export const portfolioData = {
  profile: {
    name: "Leonal Robin D",
    role: "Frontend Developer & Full-Stack Engineer",
    avatar: "/avatar.jpg",
    location: "Dindigul, Tamil Nadu",
    bio: "Computer Science and Engineering graduate with strong expertise in Front-end & Back-end web development. Currently working as a Front-end Engineer in an R&D environment at Flam, building scalable web applications and AI-powered interactive media solutions. National-level Hackathon participant with a proven ability to solve real-world problems through innovative, collaborative engineering.",
    interests: ["Web Development", "Machine Learning", "IoT", "Computer Vision"],
    education: "B.Tech CSE (2021-2025)",
  },

  socialLinks: {
    github: "https://github.com/Leonallr10",
    linkedin: "https://linkedin.com/in/leonalrobin",
    email: "leonalrobin@gmail.com",
    website: "https://leonalrobin.vercel.app",
  },

  githubStats: {
    username: "Leonallr10",
    repos: 68,
    followers: 7,
    following: 6,
    contributions: 847,
    stars: 12,
  },

  projects: [
    {
      id: 1,
      title: "ANSAN - Glaucoma Detection",
      description: "Detect Glaucoma early with our app! Project was shortlisted for Google Solutions Challenge 2024 India Regional Bootcamp.",
      techStack: ["HTML", "CSS", "JavaScript", "NodeJS", "Express.js"],
      github: "https://github.com/Leonallr10",
      demo: "#",
      featured: true,
    },
    {
      id: 2,
      title: "Fake News Detection",
      description: "Developed an AI solution for verifying news truthfulness, proposed blockchain for secure fact-check records, and implemented a queue-based cache memory for data storage.",
      techStack: ["HTML", "JS", "Flask", "BERT", "CLIP", "AWS"],
      github: "https://github.com/Leonallr10",
      demo: "#",
      featured: true,
    },
    {
      id: 3,
      title: "Medify - Medical Consultation",
      description: "MEDIFY is a React-based web app that helps users find medical centers across the USA by state and city, view available time slots, and book appointments easily.",
      techStack: ["React.js", "CSS", "JS", "Figma", "API Integration"],
      github: "https://github.com/Leonallr10",
      demo: "#",
      featured: true,
    },
    {
      id: 4,
      title: "E-Commerce Website",
      description: "A full-stack e-commerce website with user authentication, product management, and a secure payment gateway.",
      techStack: ["React.js", "Node.js", "MongoDB", "Express.js"],
      github: "https://github.com/Leonallr10",
      demo: "#",
      featured: true,
    },
    {
      id: 5,
      title: "Detective Dustbin",
      description: "An intelligent waste management system featuring automated waste detection and environmental monitoring using IoT components like ultrasonic and DHT sensors.",
      techStack: ["HC-05", "Ultrasonic Sensor", "Raspberry Pi Pico"],
      github: "https://github.com/Leonallr10",
      demo: "#",
      featured: true,
    },
    {
      id: 6,
      title: "Smart Blind Stick",
      description: "An IoT-powered assistive device for the visually impaired, offering obstacle detection, GPS tracking, and real-time navigation assistance.",
      techStack: ["ESP32", "GPS", "Ultrasonic Sensors", "Navigation"],
      github: "https://github.com/Leonallr10",
      demo: "#",
      featured: true,
    },
  ],

  experience: [
    {
      id: 1,
      role: "Frontend Developer",
      company: "Flam",
      logo: "/companies/flam.svg",
      duration: "August 2025 - Present",
      location: "Bengaluru, Karnataka",
      current: true,
      description: [
        "Built a Remotion-powered video editor with timeline-based sync for text, images, videos, and GLB overlays",
        "Engineered a Mastra + OpenAI function-calling pipeline enabling prompt-driven AI control over canvas state",
        "Introduced advanced video editing capabilities including gizmo controls, layer masking, and keyframe animation",
        "Built a full-featured AR experience dashboard with intuitive editing controls and live preview",
      ],
      technologies: ["Next.js", "TypeScript", "ThreeJS", "GitHub"],
    },
    {
      id: 2,
      role: "SDE Intern",
      company: "MANNIT",
      logo: "/companies/mannit.svg",
      duration: "February 2025 - July 2025",
      location: "Chennai, Tamil Nadu",
      description: [
        "Architected an admin-driven vector database pipeline with automatic category generation",
        "Resolved Pinecone API quota limits by engineering a hybrid FAISS local indexing layer",
        "Built PostgreSQL-backed authentication with chat history persistence",
        "Developed an OAuth-authenticated GitHub app for AI-powered code reviews",
      ],
      technologies: ["LLM", "RAG", "Faiss Vector DB", "React", "Flask"],
    },
    {
      id: 3,
      role: "SDE Intern",
      company: "Telesto Energy",
      logo: "/companies/telesto.svg",
      duration: "October 2023 - May 2024",
      location: "Coimbatore, Tamil Nadu",
      description: [
        "Implemented a responsive landing page using Django framework for enhanced security",
        "Normalized data in MySQL to improve database structure and efficiency",
        "Integrated machine learning models into frontend for real-time predictive analytics",
      ],
      technologies: ["Django", "MySQL", "Machine Learning"],
    },
  ],

  achievements: [
    {
      id: 1,
      title: "Google Solutions Challenge 2024",
      description: "ANSAN Glaucoma Detection project shortlisted for India Regional Bootcamp",
      icon: "trophy",
      year: "2024",
    },
    {
      id: 2,
      title: "5+ Hackathons Won & Participated",
      description: "National-level Hackathon participant with multiple wins",
      icon: "medal",
      year: "2023-2024",
    },
    {
      id: 3,
      title: "20+ Projects Completed",
      description: "Built diverse projects spanning web dev, ML, IoT, and mobile apps",
      icon: "star",
      year: "2021-2025",
    },
    {
      id: 4,
      title: "10+ Technologies Mastered",
      description: "Proficient in React, Next.js, Python, Flask, Django, and more",
      icon: "certificate",
      year: "2025",
    },
  ],

  skills: {
    programming: ["Python", "JavaScript", "TypeScript"],
    frameworks: ["React.js", "Next.js", "Node.js", "Express.js", "Django", "Flask"],
    aiml: ["NLP Transformers", "TensorFlow", "PyTorch", "OpenCV", "GenAI"],
    databases: ["MongoDB", "MySQL", "PostgreSQL", "Pinecone", "FaissDB", "Redis"],
    cloud: ["AWS", "GCP", "Docker", "Git", "Firebase"],
    tools: ["Postman", "Figma", "REST API", "IoT", "Blockchain"],
  },

  resume: {
    highlights: [
      "0.8+ years of professional experience in front-end development",
      "B.Tech CSE graduate with expertise in web development",
      "Currently working at Flam as Frontend Developer",
      "National-level Hackathon participant and winner",
    ],
    downloadUrl: "/resume.pdf",
  },
};

export type ConversationTopic =
  | "intro"
  | "projects"
  | "experience"
  | "achievements"
  | "skills"
  | "resume"
  | "contact"
  | "about";

export const conversationTopics: { id: ConversationTopic; title: string; icon: string }[] = [
  { id: "intro", title: "Introduction", icon: "sparkles" },
  { id: "about", title: "About Me", icon: "user" },
  { id: "projects", title: "Projects", icon: "folder" },
  { id: "experience", title: "Experience", icon: "briefcase" },
  { id: "achievements", title: "Achievements", icon: "trophy" },
  { id: "skills", title: "Skills", icon: "code" },
  { id: "resume", title: "Resume", icon: "file-text" },
  { id: "contact", title: "Contact", icon: "mail" },
];
