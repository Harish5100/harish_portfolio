export const portfolioData = {
  personalInfo: {
    name: "Harish D",
    title: "AI & Data Science Student | Full-Stack Web Developer",
    tagline: "Building clean, scalable, and intelligent web applications with Python, React, and Cloud technologies.",
    aboutBio: "Motivated and detail-oriented Web Developer pursuing a B.Tech in Artificial Intelligence and Data Science at Adhi College of Engineering and Technology (CGPA 8.00). Experienced in Python, Flask, React, JavaScript, SQL, and SQLite. Passionate about problem-solving, cloud infrastructure, machine learning, and creating user-focused digital experiences.",
    location: "Arni, Tiruvannamalai, Tamil Nadu",
    email: "d.harish902540@gmail.com",
    phone: "+91 6379743522",
    linkedin: "https://linkedin.com/in/harish-d-1349092ba",
    github: "https://github.com/Harish5100",
    leetcode: "https://leetcode.com/u/jack3522/",
    instagram: "https://www.instagram.com/jack._.d._.harish._.07?utm_source=qr&igsh=MWsxcG1lcnRycjE2eQ==",
    avatarMe: "./ME.jpeg",
    avatarImage: "./IMAGE.jpeg",
    resumePdf: "./Harish_Resume.pdf",
    availability: "Available for Internships & Freelance Projects",
    typingRoles: [
      "Web Developer",
      "AI & Data Science Student",
      "Python & Flask Specialist",
      "Oracle Certified Associate"
    ]
  },
  
  stats: [
    { label: "B.Tech CGPA", value: "8.00", icon: "Award" },
    { label: "CodeChef Solved", value: "250+", icon: "Code" },
    { label: "Certifications", value: "Verified", icon: "FileCheck" },
    { label: "Experience", value: "8 Mos", icon: "Briefcase" }
  ],

  skills: {
    programming: [
      { name: "Python", level: 90, icon: "Terminal" },
      { name: "JavaScript (ES6+)", level: 85, icon: "Code2" },
      { name: "Java", level: 80, icon: "Coffee" },
      { name: "C", level: 75, icon: "Cpu" },
      { name: "SQL", level: 85, icon: "Database" }
    ],
    webBackend: [
      { name: "React.js / HTML5 / CSS3", level: 88, icon: "Layout" },
      { name: "Flask (Python)", level: 85, icon: "Server" },
      { name: "SQLite & SQL Databases", level: 85, icon: "Database" },
      { name: "CRUD Operations & APIs", level: 90, icon: "Workflow" },
      { name: "Responsive Web Design", level: 92, icon: "Smartphone" }
    ],
    toolsCloud: [
      { name: "Oracle Cloud Infrastructure (OCI)", level: 80, icon: "Cloud" },
      { name: "GitHub Actions & CI/CD", level: 82, icon: "GitBranch" },
      { name: "Git & GitHub", level: 90, icon: "GitCommit" },
      { name: "Vercel Deployment", level: 88, icon: "Globe" },
      { name: "AI-Powered Dev Tools", level: 92, icon: "Sparkles" }
    ]
  },

  projects: [
    {
      id: "stock-market",
      title: "AI-Driven Stock Market Prediction",
      category: "AI / Machine Learning",
      description: "Predictive analytics platform utilizing Python and machine learning algorithms to analyze historical financial data and forecast stock price movements.",
      longDescription: "Engineered an end-to-end stock forecasting application. Preprocessed historical financial datasets, cleaned data pipelines, and integrated SQL databases for seamless storage. Built dynamic charts and interactive web interfaces to display financial metrics and trends for accessibility and data-driven decisions.",
      tech: ["Python", "Machine Learning", "SQL", "HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/Harish5100",
      liveDemo: null,
      featured: true,
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
      highlights: [
        "Machine Learning time-series forecasting",
        "Cleaned and integrated large historical financial datasets",
        "Interactive graphical visualizer for financial metrics",
        "Responsive accessibility-focused UI"
      ]
    },
    {
      id: "aptitude-platform",
      title: "Digital Aptitude Assessment Platform",
      category: "Full-Stack Web App",
      description: "Interactive web application for evaluating and enhancing users' problem-solving skills through structured, time-bound aptitude assessments.",
      longDescription: "Developed scoring logic, timed test modules, performance tracking dashboards, and real-time feedback mechanisms. Deployed live on Vercel with responsive user interfaces and clean UI analytics.",
      tech: ["HTML5", "CSS3", "JavaScript", "Vercel", "Git"],
      github: "https://github.com/Harish5100/new-project",
      liveDemo: "https://new-project-one-topaz.vercel.app",
      featured: true,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      highlights: [
        "Time-bound assessment engine with live timer",
        "Scoring & detailed performance analytics dashboard",
        "Instant user feedback & explanations",
        "Hosted live on Vercel"
      ]
    },
    {
      id: "book-buddy",
      title: "Book Buddy Library Management System",
      category: "Web & Database",
      description: "Database-driven library system for tracking book inventories, user memberships, and lending transactions.",
      longDescription: "Enhanced web features for the Book Buddy platform using Python, Flask, HTML, CSS, and SQLite database. Designed user-friendly operations for book checkout, member profiles, and search operations.",
      tech: ["Python", "Flask", "SQLite", "HTML/CSS", "UI/UX Design"],
      github: "https://github.com/Harish5100",
      liveDemo: null,
      featured: false,
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80",
      highlights: [
        "SQLite schema for books, members & borrowings",
        "Flask backend route logic & CRUD operations",
        "Responsive book catalog search UI"
      ]
    }
  ],

  certificates: [
    {
      id: "oci-cloud",
      title: "Oracle Certified Foundations Associate",
      issuer: "Oracle University",
      date: "May 07, 2025",
      certId: "101594920OCI25FNDCFA",
      category: "Cloud & Infrastructure",
      description: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate credential.",
      file: "./eCertificate oci.pdf",
      badgeType: "Gold Certification",
      badgeColor: "from-amber-500 to-yellow-600"
    },
    {
      id: "github-actions",
      title: "Learning GitHub Actions: Event-Driven Automation",
      issuer: "LinkedIn Learning",
      date: "Dec 07, 2025",
      certId: "687b14cf3a87e87338a7bfdd1f954fcab988bc12345c06593f220886e825b74d",
      category: "DevOps & Automation",
      description: "Event-driven workflow automation, CI/CD pipelines, and GitHub Action triggers.",
      file: "./CertificateOfCompletion_Learning GitHub Actions EventDriven Automation for Your Codebase.pdf",
      badgeType: "Professional Course",
      badgeColor: "from-blue-500 to-indigo-600"
    },
    {
      id: "guvi-python",
      title: "Python Certification",
      issuer: "GUVI | HCL (Google for Education Partner)",
      date: "Dec 16, 2025",
      certId: "7Ro6539lh560CG1806",
      category: "Programming",
      description: "Comprehensive Python programming certification verified by GUVI and HCL.",
      file: "./HCL GUVI Certification - 7Ro6539lh560CG1806.png",
      badgeType: "Verified Certificate",
      badgeColor: "from-emerald-500 to-teal-600"
    },
    {
      id: "infosys-dsa-java",
      title: "Data Structures and Algorithms Using Java",
      issuer: "Infosys Springboard",
      date: "Oct 26, 2025",
      certId: "Springboard-DS-Java",
      category: "Core Computer Science",
      description: "Interactive mastery of Data Structures and Algorithms using Java.",
      file: "./DS JAVA.pdf",
      badgeType: "Specialization",
      badgeColor: "from-purple-500 to-pink-600"
    },
    {
      id: "infosys-py1",
      title: "Programming Fundamentals using Python - Part 1",
      issuer: "Infosys Springboard",
      date: "Oct 26, 2025",
      certId: "Springboard-PY1",
      category: "Programming",
      description: "Core logic building, control structures, and Python fundamentals.",
      file: "./PY 1.pdf",
      badgeType: "Course Completion",
      badgeColor: "from-cyan-500 to-blue-600"
    },
    {
      id: "infosys-py2",
      title: "Programming Fundamentals using Python - Part 2",
      issuer: "Infosys Springboard",
      date: "Oct 26, 2025",
      certId: "Springboard-PY2",
      category: "Programming",
      description: "Advanced data structures, functions, modular programming, and problem solving in Python.",
      file: "./PY 2.pdf",
      badgeType: "Course Completion",
      badgeColor: "from-cyan-600 to-teal-600"
    },
    {
      id: "codechef-silver",
      title: "250 Problems Solved - Problem Solver Silver Badge",
      issuer: "CodeChef",
      date: "Competitive Milestone",
      certId: "CodeChef-Silver-250",
      category: "Competitive Programming",
      description: "Achieved Silver Badge on CodeChef for solving over 250 algorithmic problems.",
      file: "./CodeChefBadge (1).png",
      badgeType: "Silver Badge",
      badgeColor: "from-slate-300 to-slate-500"
    },
    {
      id: "codechef-bronze",
      title: "50 Problems Solved - Problem Solver Bronze Badge",
      issuer: "CodeChef",
      date: "Competitive Milestone",
      certId: "CodeChef-Bronze-50",
      category: "Competitive Programming",
      description: "Earned Bronze Badge on CodeChef for solving 50 problem milestones.",
      file: "./CodeChefBadge.png",
      badgeType: "Bronze Badge",
      badgeColor: "from-amber-600 to-yellow-700"
    }
  ],

  experience: [
    {
      role: "Software Development Trainee",
      company: "TNCWWB (Government Organized Course)",
      duration: "6 Months",
      type: "Traineeship",
      location: "Tamil Nadu, India",
      points: [
        "Completed an intensive 6-month software development training program focused on practical software engineering.",
        "Gained hands-on experience building software applications through the complete SDLC.",
        "Applied industry coding standards, version control workflows, and debugging techniques."
      ]
    },
    {
      role: "Web Development Intern",
      company: "Book Buddy Lending Library",
      duration: "2 Months",
      type: "Internship",
      location: "Tamil Nadu, India",
      points: [
        "Developed and enhanced web-based library management features using Python, Flask, HTML, and CSS.",
        "Implemented database-driven operations using SQLite for books, user registration, and borrowing tracking.",
        "Improved UI responsiveness and frontend user experience across different screen sizes."
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech in Artificial Intelligence and Data Science",
      institution: "Adhi College of Engineering and Technology",
      period: "2023 – 2027",
      grade: "CGPA: 8.00",
      description: "Focusing on Machine Learning, Algorithms, Data Structures, SQL Database Management, and Web Technologies."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Subramaniya Sastri Higher Secondary School, Arni",
      period: "Passed",
      grade: "HSC Pass",
      description: "Computer Science & Mathematics Stream."
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Subramaniya Sastri Higher Secondary School, Arni",
      period: "Completed",
      grade: "66%",
      description: "General Schooling with emphasis on Science & Mathematics."
    }
  ]
};
