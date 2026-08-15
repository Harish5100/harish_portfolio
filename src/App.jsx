import React, { useState, useEffect } from 'react';
import { portfolioData } from './data/portfolioData';
import { 
  Award, Code, FileCheck, Briefcase, Terminal, Code2, Coffee, Cpu, Database, 
  Layout, Server, Smartphone, Workflow, Layers, Cloud, GitBranch, GitCommit, 
  Globe, Sparkles, Sun, Moon, Menu, X, ArrowRight, Download, Github, Linkedin, 
  Instagram, Mail, Phone, MapPin, CheckCircle, ExternalLink, Send, FileText, AlertCircle
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [typingIndex, setTypingIndex] = useState(0);
  const [currentRole, setCurrentRole] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [activeCertTab, setActiveCertTab] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [formToast, setFormToast] = useState(null);

  // Typing effect logic
  useEffect(() => {
    const roles = portfolioData.personalInfo.typingRoles;
    let charIndex = currentRole.length;
    let timeout;

    if (isTyping) {
      if (charIndex < roles[typingIndex].length) {
        timeout = setTimeout(() => {
          setCurrentRole(roles[typingIndex].substring(0, charIndex + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setIsTyping(false), 2000);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setCurrentRole(roles[typingIndex].substring(0, charIndex - 1));
        }, 40);
      } else {
        setIsTyping(true);
        setTypingIndex((prev) => (prev + 1) % roles.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [currentRole, isTyping, typingIndex]);

  // Toggle Theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Filter Certificates
  const certCategories = ["All", "Cloud & Infrastructure", "DevOps & Automation", "Programming", "Competitive Programming", "Computer Science"];
  const filteredCertificates = activeCertTab === "All" 
    ? portfolioData.certificates 
    : portfolioData.certificates.filter(c => c.category === activeCertTab);

  // Handle Contact Form Submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setFormToast({ type: "error", message: "Please fill in all required fields." });
      setTimeout(() => setFormToast(null), 4000);
      return;
    }

    setFormToast({ type: "success", message: "Thank you! Harish has received your message and will get back to you shortly." });
    setContactForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setFormToast(null), 5000);
  };

  return (
    <div className={`min-h-screen ${darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"} transition-colors duration-300`}>
      
      {/* TOAST NOTIFICATION */}
      {formToast && (
        <div className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3 text-white transition-all transform duration-300 ${formToast.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'}`}>
          {formToast.type === 'success' ? <CheckCircle className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
          <span className="font-medium text-sm">{formToast.message}</span>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass-panel border-b border-slate-200 dark:border-slate-800/50 px-4 lg:px-12 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-sky-500 group-hover:border-purple-500 transition-colors">
            <img src={portfolioData.personalInfo.avatarMe} alt="Harish D" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight gradient-text">HARISH D</span>
            <span className="block text-xs text-slate-500 dark:text-slate-400 font-mono">B.Tech AI & Data Science</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#about" className="hover:text-sky-500 transition-colors">About</a>
          <a href="#skills" className="hover:text-sky-500 transition-colors">Skills</a>
          <a href="#certificates" className="hover:text-sky-500 transition-colors flex items-center space-x-1">
            <span>Certificates</span>
          </a>
          <a href="#projects" className="hover:text-sky-500 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-sky-500 transition-colors">Experience</a>
          <a href="#contact" className="hover:text-sky-500 transition-colors">Contact</a>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <button 
            onClick={() => setShowResumeModal(true)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all flex items-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>View Resume</span>
          </button>
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800/60 hover:bg-slate-300 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-3">
          <button onClick={toggleTheme} className="p-2 text-slate-700 dark:text-slate-300">
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-700 dark:text-slate-300">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 z-30 glass-panel border-b border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 dark:text-slate-300 hover:text-sky-500 font-medium">About</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 dark:text-slate-300 hover:text-sky-500 font-medium">Skills</a>
          <a href="#certificates" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 dark:text-slate-300 hover:text-sky-500 font-medium">Certificates</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 dark:text-slate-300 hover:text-sky-500 font-medium">Projects</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 dark:text-slate-300 hover:text-sky-500 font-medium">Experience</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 dark:text-slate-300 hover:text-sky-500 font-medium">Contact</a>
          <button 
            onClick={() => { setShowResumeModal(true); setMobileMenuOpen(false); }}
            className="w-full py-2.5 rounded-xl bg-sky-500 text-white font-medium text-sm flex items-center justify-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>Digital Resume</span>
          </button>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>{portfolioData.personalInfo.availability}</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Hi, I'm <span className="gradient-text">{portfolioData.personalInfo.name}</span>
          </h1>

          <div className="h-10 font-mono text-xl sm:text-2xl text-sky-600 dark:text-sky-400 font-semibold flex items-center justify-center md:justify-start">
            <span>{currentRole}</span>
            <span className="w-0.5 h-6 bg-sky-500 ml-1 animate-pulse"></span>
          </div>

          <p className="text-slate-600 dark:text-slate-400 max-w-xl text-base sm:text-lg leading-relaxed">
            {portfolioData.personalInfo.tagline}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
            <a 
              href="#projects" 
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 text-white font-semibold text-sm shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-105 transition-all flex items-center space-x-2"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a 
              href="#certificates" 
              className="px-6 py-3.5 rounded-xl glass-panel text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-white border border-slate-300 dark:border-slate-700 font-semibold text-sm transition-all flex items-center space-x-2"
            >
              <Award className="w-4 h-4 text-sky-500" />
              <span>View Certificates</span>
            </a>

            <button 
              onClick={() => setShowResumeModal(true)}
              className="px-5 py-3.5 rounded-xl glass-panel text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-semibold text-sm transition-all flex items-center space-x-2"
            >
              <Download className="w-4 h-4 text-emerald-500" />
              <span>CV</span>
            </button>
          </div>

          {/* Social Icons Bar */}
          <div className="flex items-center justify-center md:justify-start space-x-4 pt-4 text-slate-500 dark:text-slate-400">
            <a href={portfolioData.personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors p-2.5 rounded-xl bg-slate-200/60 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800" title="GitHub Profile">
              <Github className="w-5 h-5" />
            </a>
            <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-sky-500 transition-colors p-2.5 rounded-xl bg-slate-200/60 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800" title="LinkedIn Profile">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={portfolioData.personalInfo.leetcode} target="_blank" rel="noreferrer" className="hover:text-amber-500 transition-colors p-2.5 rounded-xl bg-slate-200/60 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800" title="LeetCode Profile">
              <Code2 className="w-5 h-5" />
            </a>
            <a href={portfolioData.personalInfo.instagram} target="_blank" rel="noreferrer" className="hover:text-pink-500 transition-colors p-2.5 rounded-xl bg-slate-200/60 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800" title="Instagram Profile">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Hero Image Card */}
        <div className="relative group">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-400 via-purple-500 to-pink-500 opacity-40 blur-xl group-hover:opacity-70 transition duration-500 animate-glow-pulse"></div>
          
          <div className="relative w-72 sm:w-80 h-96 rounded-3xl overflow-hidden glass-panel border border-slate-200 dark:border-slate-700 shadow-2xl">
            <img 
              src={portfolioData.personalInfo.avatarMe} 
              alt="Harish D Profile" 
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
            />
            
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6 space-y-1">
              <h3 className="text-xl font-bold text-white">{portfolioData.personalInfo.name}</h3>
              <p className="text-xs text-sky-300 font-mono">B.Tech AI & Data Science (CGPA: 8.00)</p>
              <p className="text-xs text-slate-300 flex items-center pt-1">
                <MapPin className="w-3.5 h-3.5 text-rose-400 mr-1" />
                <span>Tiruvannamalai, Tamil Nadu</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-10 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioData.stats.map((st, i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 hover:border-sky-300 dark:hover:border-slate-700 transition-all text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                {st.icon === 'award' && <Award className="w-6 h-6" />}
                {st.icon === 'code' && <Code className="w-6 h-6" />}
                {st.icon === 'file-check' && <FileCheck className="w-6 h-6" />}
                {st.icon === 'briefcase' && <Briefcase className="w-6 h-6" />}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold gradient-text">{st.value}</div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest">Get To Know Me</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">About Harish D</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 relative">
            <div className="w-full h-96 rounded-3xl overflow-hidden glass-panel border border-slate-200 dark:border-slate-700 shadow-xl">
              <img src={portfolioData.personalInfo.avatarImage} alt="Harish D About" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
              {portfolioData.personalInfo.aboutBio}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl glass-panel border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">Education</span>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">B.Tech in AI & Data Science</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Adhi College of Engineering & Technology (2023-2027)</p>
              </div>

              <div className="p-4 rounded-xl glass-panel border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Core Focus</span>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Python, Flask & Full-Stack</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Web App Development & Machine Learning</p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Certified in <strong>Oracle Cloud Infrastructure (OCI)</strong> and <strong>GitHub Actions</strong></span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Solved <strong>250+ Algorithmic Problems</strong> on CodeChef (Silver Badge)</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Hands-on internship experience in <strong>Python, Flask, SQLite</strong> web development</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-bold text-[#38BDF8] uppercase tracking-widest">Technical Proficiency</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">Skills & Tech Stack</h3>
          <p class="text-sm text-[#94A3B8] max-w-xl mx-auto">Hover over any tool box to pause the rotation and explore details.</p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#2563EB] to-[#38BDF8] mx-auto rounded-full"></div>
        </div>

        {/* Vertically Stacked Category Boxes (One by One) */}
        <div className="space-y-8">
          {/* Box 1: Programming Languages */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 bg-[#111827] space-y-4">
            <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center border border-[#38BDF8]/30">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#F8FAFC]">Programming Languages</h4>
                <span className="text-xs text-[#94A3B8]">Core algorithmic & application coding languages</span>
              </div>
            </div>

            <div className="marquee-container">
              <div className="marquee-track">
                {[...portfolioData.skills.programming, ...portfolioData.skills.programming].map((sk, i) => (
                  <div key={i} className="skill-tool-card px-5 py-3 rounded-2xl bg-[#0B1120] border border-slate-700/60 text-[#F8FAFC] flex items-center space-x-3 shadow-md shrink-0">
                    <span className="text-xl">⚡</span>
                    <span className="font-bold text-sm">{sk.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Box 2: Web & Backend Dev */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 bg-[#111827] space-y-4">
            <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center border border-[#38BDF8]/30">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#F8FAFC]">Web & Backend Dev</h4>
                <span className="text-xs text-[#94A3B8]">Frontend UI, frameworks & database backend integration</span>
              </div>
            </div>

            <div className="marquee-container">
              <div className="marquee-track reverse">
                {[...portfolioData.skills.webBackend, ...portfolioData.skills.webBackend].map((sk, i) => (
                  <div key={i} className="skill-tool-card px-5 py-3 rounded-2xl bg-[#0B1120] border border-slate-700/60 text-[#F8FAFC] flex items-center space-x-3 shadow-md shrink-0">
                    <span className="text-xl">🌐</span>
                    <span className="font-bold text-sm">{sk.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Box 3: Cloud & DevOps Tools */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 bg-[#111827] space-y-4">
            <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center border border-[#38BDF8]/30">
                <Cloud className="w-5 h-5" />
              </div>
              <div>
                <h4 class="font-bold text-lg text-[#F8FAFC]">Cloud & DevOps Tools</h4>
                <span class="text-xs text-[#94A3B8]">Cloud deployment, CI/CD automation & version control</span>
              </div>
            </div>

            <div className="marquee-container">
              <div className="marquee-track slow">
                {[...portfolioData.skills.toolsCloud, ...portfolioData.skills.toolsCloud].map((sk, i) => (
                  <div key={i} className="skill-tool-card px-5 py-3 rounded-2xl bg-[#0B1120] border border-slate-700/60 text-[#F8FAFC] flex items-center space-x-3 shadow-md shrink-0">
                    <span className="text-xl">☁️</span>
                    <span className="font-bold text-sm">{sk.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATES & BADGES SECTION */}
      <section id="certificates" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest">Verified Achievements</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">Certificates & Badges</h3>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm">
            Explore Harish's verified credentials from Oracle, LinkedIn Learning, Infosys Springboard, GUVI/HCL, and CodeChef.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          {certCategories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCertTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeCertTab === cat ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25' : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificate Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((cert) => (
            <div 
              key={cert.id}
              className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-slate-700 transition-all p-6 flex flex-col justify-between space-y-4 group hover:-translate-y-1 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full text-white ${cert.badgeColor}`}>
                    {cert.badgeType}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{cert.date}</span>
                </div>

                <h4 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors leading-snug">
                  {cert.title}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center">
                  <Award className="w-4 h-4 text-sky-500 mr-1.5" />
                  {cert.issuer}
                </span>

                <button 
                  onClick={() => setSelectedCert(cert)}
                  className="px-3 py-1.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-500 hover:text-white text-xs font-semibold transition-colors flex items-center space-x-1"
                >
                  <span>View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest">Portfolio Showcase</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">Featured Projects</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.projects.map((prj) => (
            <div key={prj.id} className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between group hover:border-sky-300 dark:hover:border-slate-700 transition-all shadow-sm">
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img src={prj.image} alt={prj.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-sky-300 border border-slate-700">
                    {prj.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h4 className="font-bold text-xl text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">{prj.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{prj.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {prj.tech.map((t, idx) => (
                      <span key={idx} className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center space-x-3">
                <button 
                  onClick={() => setSelectedProject(prj)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs transition-colors text-center"
                >
                  Details & Features
                </button>
                {prj.liveDemo && (
                  <a href={prj.liveDemo} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-sky-500 text-white hover:bg-sky-600 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {prj.github && (
                  <a href={prj.github} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION SECTION */}
      <section id="experience" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-16">
        {/* Experience */}
        <div className="space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest">Career Journey</h2>
            <h3 className="text-3xl font-bold tracking-tight">Work Experience</h3>
            <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {portfolioData.experience.map((exp, i) => (
              <div key={i} className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 relative pl-8 border-l-4 border-l-sky-500 space-y-3 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-lg text-slate-900 dark:text-white">{exp.role}</h4>
                    <span className="text-sm font-semibold text-sky-600 dark:text-sky-400">{exp.company}</span>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">{exp.duration}</span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="leading-relaxed">{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="space-y-8 pt-8">
          <div className="text-center space-y-3">
            <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest">Academic Background</h2>
            <h3 className="text-3xl font-bold tracking-tight">Education</h3>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {portfolioData.education.map((edu, i) => (
              <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400 font-mono">{edu.period}</span>
                <h4 className="font-bold text-base text-slate-900 dark:text-white leading-snug">{edu.degree}</h4>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{edu.institution}</p>
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{edu.grade}</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest">Let's Connect</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">Get In Touch</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-10">
          {/* Contact Info Cards */}
          <div className="md:col-span-5 space-y-6">
            <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
              <h4 className="font-bold text-lg text-slate-900 dark:text-white">Contact Information</h4>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Email Address</span>
                    <a href={`mailto:${portfolioData.personalInfo.email}`} className="text-sm font-semibold text-slate-900 dark:text-white hover:text-sky-500 transition-colors">
                      {portfolioData.personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Phone / WhatsApp</span>
                    <a href={`tel:${portfolioData.personalInfo.phone}`} className="text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-500 transition-colors">
                      {portfolioData.personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Location</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {portfolioData.personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7">
            <form onSubmit={handleContactSubmit} className="glass-panel p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
              <h4 className="font-bold text-lg text-slate-900 dark:text-white">Send Me a Message</h4>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Name *</label>
                  <input 
                    type="text" 
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Email *</label>
                  <input 
                    type="email" 
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Subject</label>
                <input 
                  type="text" 
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  placeholder="Project Opportunity / Inquiry"
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Message *</label>
                <textarea 
                  rows="4"
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 text-white font-semibold text-sm hover:opacity-95 transition-all shadow-lg shadow-sky-500/25 flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CERTIFICATE VIEWER MODAL */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-4xl max-h-[90vh] glass-panel rounded-2xl border border-slate-300 dark:border-slate-700 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">{selectedCert.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedCert.issuer} • {selectedCert.date}</p>
              </div>
              <button onClick={() => setSelectedCert(null)} className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg bg-slate-100 dark:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-slate-900">
              {selectedCert.type === 'image' ? (
                <img src={selectedCert.file} alt={selectedCert.title} className="max-w-full max-h-[65vh] object-contain rounded-lg shadow-xl" />
              ) : (
                <iframe src={selectedCert.file} title={selectedCert.title} className="w-full h-[65vh] rounded-lg border border-slate-800"></iframe>
              )}
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">ID: {selectedCert.certId}</span>
              <a href={selectedCert.file} download className="px-4 py-2 rounded-xl bg-sky-500 text-white font-semibold text-xs hover:bg-sky-600 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download File</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl max-h-[90vh] glass-panel rounded-2xl border border-slate-300 dark:border-slate-700 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">{selectedProject.title}</h3>
              <button onClick={() => setSelectedProject(null)} className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg bg-slate-100 dark:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6 space-y-6">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-56 object-cover rounded-xl border border-slate-200 dark:border-slate-800" />
              
              <div className="space-y-3">
                <h4 className="font-bold text-base text-sky-600 dark:text-sky-400">Project Overview</h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{selectedProject.longDescription}</p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-base text-emerald-600 dark:text-emerald-400">Key Features & Highlights</h4>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-base text-purple-600 dark:text-purple-400">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center space-x-4">
              {selectedProject.liveDemo && (
                <a href={selectedProject.liveDemo} target="_blank" rel="noreferrer" className="flex-1 py-2.5 rounded-xl bg-sky-500 text-white font-semibold text-xs text-center hover:bg-sky-600 transition-colors">
                  Launch Live Demo
                </a>
              )}
              {selectedProject.github && (
                <a href={selectedProject.github} target="_blank" rel="noreferrer" className="flex-1 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs text-center hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                  View GitHub Source
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* DIGITAL RESUME MODAL */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-4xl max-h-[92vh] glass-panel rounded-2xl border border-slate-300 dark:border-slate-700 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Harish D - Digital Resume</h3>
              <button onClick={() => setShowResumeModal(false)} className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg bg-slate-100 dark:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6 bg-slate-900 space-y-6">
              <iframe src={portfolioData.personalInfo.resumePdf} title="Harish Resume PDF" className="w-full h-[65vh] rounded-xl border border-slate-800"></iframe>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">Official PDF Resume</span>
              <a href={portfolioData.personalInfo.resumePdf} download className="px-5 py-2.5 rounded-xl bg-sky-500 text-white font-semibold text-xs hover:bg-sky-600 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="py-8 px-6 border-t border-slate-200 dark:border-slate-800/80 text-center text-xs text-slate-500 dark:text-slate-400 space-y-3">
        <p>© {new Date().getFullYear()} Harish D. All Rights Reserved.</p>
        <p className="text-slate-500 dark:text-slate-400">Crafted with React, Tailwind CSS, & Lucide Icons</p>
      </footer>

    </div>
  );
}
