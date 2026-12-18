export const profile = {
  name: "Sharada Pujari",
  title: "AI Engineer | Generative AI Developer",
  email: "sharadapujari7709@gmail.com",
  phone: "+91 77740 37709",
  location: "India",
  linkedin: "https://linkedin.com/in/sharada-pujari-978aa2268",
  github: "https://github.com/Sharada-Pujari",
  resume: `${import.meta.env.BASE_URL}Sharada_Pujari_Resume.pdf`,
  photo: `${import.meta.env.BASE_URL}images/sharada.jpg`,
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "SQL"],
  },
  {
    title: "AI & Machine Learning",
    items: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Scikit-learn", "Pandas"],
  },
  {
    title: "Generative AI",
    items: [
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "LangGraph",
      "Prompt Engineering",
      "AI Agents",
      "Vector Databases",
      "Embeddings",
    ],
  },
  {
    title: "Backend Development",
    items: ["FastAPI", "Flask", "REST APIs", "API Integration"],
  },
  {
    title: "Database",
    items: ["MySQL", "Qdrant", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Developer Tools",
    items: ["Git", "GitHub", "VS Code", "Docker"],
  },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  accent: string;
  short: string;
  description: string;
  features: string[];
  stack: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "knowflow",
    name: "KnowFlow AI",
    category: "Enterprise Knowledge Assistant",
    accent: "from-indigo-500 to-cyan-400",
    short:
      "Enterprise knowledge assistant for authorized document Q&A with citations and role-based access.",
    description:
      "An enterprise knowledge assistant that allows administrators to upload company documents and employees to ask questions based on authorized documents.",
    features: [
      "Admin and employee experiences",
      "Document upload and management",
      "Role-based document access",
      "RAG-based question answering",
      "Context-based responses with citations",
      "Python-based calculations for business data",
    ],
    stack: ["Python", "FastAPI", "LLMs", "RAG", "Vector Database", "React"],
    github: "https://github.com/Sharada-Pujari/knowflow-ai",
    live: "https://knowflow-jvri.onrender.com/",
  },
  {
    id: "documind",
    name: "DocuMind AI",
    category: "Document Research Assistant",
    accent: "from-fuchsia-500 to-orange-400",
    short:
      "Document research assistant with hybrid retrieval, reranking, and page-level citations.",
    description:
      "An AI-powered document research assistant that processes company documents and answers questions using relevant retrieved information.",
    features: [
      "PDF, DOCX and TXT document processing",
      "Text extraction and chunking",
      "Vector embeddings",
      "Hybrid retrieval using dense search and BM25",
      "Reranking relevant results",
      "Evidence-based answers with document and page citations",
    ],
    stack: ["Python", "RAG", "Qdrant", "BM25", "Embeddings", "LLMs"],
    github: "https://github.com/Sharada-Pujari/documind",
  },
  {
    id: "offer-lens",
    name: "Offer Lens",
    category: "AI-Powered Job Offer Analyzer",
    accent: "from-cyan-400 to-blue-500",
    short:
      "Helps students evaluate placement and job messages before they reply — with signals and a checklist.",
    description:
      "An AI-powered application that helps students and job seekers evaluate job-related messages and offers before responding.",
    features: [
      "Analyze job offers and recruitment messages",
      "Identify suspicious or concerning statements",
      "Explain the reasons behind the analysis",
      "Provide a practical verification checklist",
      "Answer questions based on the submitted message",
    ],
    stack: ["Python", "Generative AI", "LLMs", "Prompt Engineering", "APIs"],
    github: "https://github.com/Sharada-Pujari/offer-lens",
  },
  {
    id: "agentic-support",
    name: "Agentic Customer Support",
    category: "Multi-Agent Support System",
    accent: "from-pink-500 to-yellow-400",
    short:
      "Multi-agent support desk with policy RAG, order tools, and human-approved refunds.",
    description:
      "A multi-agent customer support application that understands queries, retrieves company policies with RAG, checks order and refund eligibility through tools, and executes permitted operations only after human approval.",
    features: [
      "Supervisor agent plans the request and routes specialist agents",
      "Policy retrieval with grounded, cited answers",
      "Order status and eligibility checks via database tools",
      "Refund and cancellation flows with human-in-the-loop approval",
      "Traceable agent decisions for safer support operations",
    ],
    stack: ["Python", "LangGraph", "LangChain", "RAG", "PostgreSQL", "Streamlit"],
    github: "https://github.com/Sharada-Pujari/agentic-customer-support",
    live: "https://northstar-support-sp8q.onrender.com/",
  },
];

export const experience = [
  {
    role: "AI Intern",
    company: "1Gen",
    duration: "February 2026 – Present",
    points: [
      "Contributing to Generative AI and LLM-based applications.",
      "Working on prompt engineering and API integrations.",
      "Developing AI-powered application features.",
      "Contributing to backend and frontend development.",
      "Working with modern AI technologies to develop practical solutions.",
    ],
  },
];

export const certifications = [
  {
    title: "Bharat AI Expert Certificate",
    issuer: "NPCI and NVIDIA",
    description:
      "Recognized as Bharat AI Expert for excellence in AI learning and application under the NPCI & NVIDIA program.",
    file: `${import.meta.env.BASE_URL}certificates/bharat-ai-expert.pdf`,
  },
  {
    title: "Certificate of Participation — AI for Students",
    issuer: "NxtWave",
    description:
      "Participated in the workshop by AI expert Mr. Abhinav Devaguptapu on ‘AI for Students: Build Your Own Generative AI Model’.",
    file: `${import.meta.env.BASE_URL}certificates/nxtwave-ai-workshop.png`,
  },
  {
    title: "Java Programming with JDBC",
    issuer: "APTTECH Campus Recruitment Training",
    description:
      "Completed a 3-month certificate in Java Programming with Java Database Connectivity (October 2023 – January 2024) with Grade A. Certificate ID: JDB106.",
    file: `${import.meta.env.BASE_URL}certificates/apttech-java-jdbc.png`,
  },
  {
    title: "Adobe India Hackathon",
    issuer: "Adobe",
    description: "Advanced to Round 2 of the Adobe India Hackathon (2024).",
    file: `${import.meta.env.BASE_URL}certificates/adobe-hackathon.pdf`,
  },
];
