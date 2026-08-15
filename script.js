/* ==========================================================================
   HARISH D PORTFOLIO - ADVANCED VINTAGE COFFEE SCRIPT ENGINE
   ========================================================================== */

// --- TAILWIND CONFIGURATION ---
window.tailwind = window.tailwind || {};
window.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        espresso: {
          950: '#100905',
          900: '#140C07',
          800: '#1C120C',
          700: '#2A1B12',
          600: '#3D271D',
        },
        coffee: {
          900: '#2C1A10',
          800: '#3D271D',
          700: '#5C3D2E',
          600: '#754E3B',
          500: '#8C5A3C',
          400: '#A8714C',
          300: '#C68B59',
          200: '#D4A373',
          100: '#E6CCB2',
          50:  '#F5EBE0',
        },
        latte: '#E6CCB2',
        cream: '#FFFBF7',
        parchment: '#FAF6F0',
        amberGold: '#D4A373',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      }
    }
  }
};

// --- CERTIFICATES DATA ---
const certificates = [
  {
    id: "oci-cloud",
    title: "Oracle Certified Foundations Associate",
    issuer: "Oracle University",
    date: "May 07, 2025",
    certId: "101594920OCI25FNDCFA",
    category: "Cloud & Infrastructure",
    description: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate credential issued by Oracle Corporation.",
    file: "./eCertificate oci.pdf",
    badgeType: "Gold Certification",
    badgeColor: "bg-gradient-to-r from-[#D4A373] to-[#C68B59] text-[#140C07]",
    type: "pdf"
  },
  {
    id: "github-actions",
    title: "Learning GitHub Actions: Event-Driven Automation",
    issuer: "LinkedIn Learning",
    date: "Dec 07, 2025",
    certId: "687b14cf3a87e87338a7bfdd1f954fcab988bc12345c06593f220886e825b74d",
    category: "DevOps & Automation",
    description: "Event-driven workflow automation, CI/CD pipeline configuration, and GitHub Actions repository management.",
    file: "./CertificateOfCompletion_Learning GitHub Actions EventDriven Automation for Your Codebase.pdf",
    badgeType: "Professional Course",
    badgeColor: "bg-gradient-to-r from-[#8C5A3C] to-[#5C3D2E] text-[#FFFBF7]",
    type: "pdf"
  },
  {
    id: "guvi-python",
    title: "Python Certification",
    issuer: "GUVI | HCL (Google for Education Partner)",
    date: "Dec 16, 2025",
    certId: "7Ro6539lh560CG1806",
    category: "Programming",
    description: "Python Programming Achievement Certificate certified by GUVI Geek Networks & HCL.",
    file: "./HCL GUVI Certification - 7Ro6539lh560CG1806.png",
    badgeType: "Verified Certificate",
    badgeColor: "bg-gradient-to-r from-[#C68B59] to-[#8C5A3C] text-[#FFFBF7]",
    type: "image"
  },
  {
    id: "infosys-dsa-java",
    title: "Data Structures and Algorithms Using Java",
    issuer: "Infosys Springboard",
    date: "Oct 26, 2025",
    certId: "Springboard-DS-Java",
    category: "Computer Science",
    description: "Course completion certificate in Data Structures and Algorithms using Java from Infosys Springboard.",
    file: "./DS JAVA.pdf",
    badgeType: "Infosys Certification",
    badgeColor: "bg-gradient-to-r from-[#754E3B] to-[#5C3D2E] text-[#E6CCB2]",
    type: "pdf"
  },
  {
    id: "infosys-py1",
    title: "Programming Fundamentals using Python - Part 1",
    issuer: "Infosys Springboard",
    date: "Oct 26, 2025",
    certId: "Springboard-PY1",
    category: "Programming",
    description: "Comprehensive foundation in Python logic, control flows, and core structures.",
    file: "./PY 1.pdf",
    badgeType: "Course Certificate",
    badgeColor: "bg-gradient-to-r from-[#A8714C] to-[#8C5A3C] text-[#FFFBF7]",
    type: "pdf"
  },
  {
    id: "infosys-py2",
    title: "Programming Fundamentals using Python - Part 2",
    issuer: "Infosys Springboard",
    date: "Oct 26, 2025",
    certId: "Springboard-PY2",
    category: "Programming",
    description: "Advanced Python functions, object-oriented concepts, and algorithmic problem-solving.",
    file: "./PY 2.pdf",
    badgeType: "Course Certificate",
    badgeColor: "bg-gradient-to-r from-[#8C5A3C] to-[#754E3B] text-[#FFFBF7]",
    type: "pdf"
  },
  {
    id: "codechef-silver",
    title: "250 Problems Solved - Problem Solver Silver Badge",
    issuer: "CodeChef",
    date: "Competitive Milestone",
    certId: "CodeChef-Silver-250",
    category: "Competitive Programming",
    description: "Awarded Silver Badge on CodeChef platform for solving 250+ competitive programming challenges.",
    file: "./CodeChefBadge (1).png",
    badgeType: "Silver Badge",
    badgeColor: "bg-gradient-to-r from-[#D4A373] to-[#A8714C] text-[#140C07]",
    type: "image"
  },
  {
    id: "codechef-bronze",
    title: "50 Problems Solved - Problem Solver Bronze Badge",
    issuer: "CodeChef",
    date: "Competitive Milestone",
    certId: "CodeChef-Bronze-50",
    category: "Competitive Programming",
    description: "Earned Bronze Badge on CodeChef platform for solving 50 algorithm problems.",
    file: "./CodeChefBadge.png",
    badgeType: "Bronze Badge",
    badgeColor: "bg-gradient-to-r from-[#8C5A3C] to-[#3D271D] text-[#E6CCB2]",
    type: "image"
  }
];

// --- PROJECTS DATA ---
const projects = [
  {
    id: "stock-market",
    title: "AI-Driven Stock Market Prediction",
    category: "AI / Machine Learning",
    description: "Predictive analytics platform utilizing Python and machine learning algorithms to analyze historical financial data and forecast stock price movements.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    tech: ["Python", "Machine Learning", "Scikit-Learn", "Pandas", "SQL", "PPTX Presentation"],
    pptx: "./ai_stock_prediction.pptx",
    github: "https://github.com/Harish5100",
    details: "This application uses time-series machine learning models to analyze historical stock data, identify technical market indicators, and output predictive trend probabilities with high accuracy."
  },
  {
    id: "aptitude-platform",
    title: "Digital Aptitude Assessment Platform",
    category: "Full-Stack Web App",
    description: "The Digital Aptitude Assessment System is a web-based application developed to simplify and automate the process of conducting aptitude examinations.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    tech: ["HTML5/CSS3", "JavaScript", "Python", "Flask", "SQLite", "PostgreSQL (Neon Cloud)"],
    demo: "https://new-project-one-topaz.vercel.app",
    reportPdf: "./D APP.pdf",
    github: "https://github.com/Harish5100/new-project",
    details: `
      <div class="space-y-3 text-xs sm:text-sm leading-relaxed">
        <p>The Digital Aptitude Assessment System is a web-based application developed to simplify and automate the process of conducting aptitude examinations. The main purpose of this project is to provide an online platform where administrators can manage tests and students can participate in assessments easily.</p>
        <p><strong>System Modules:</strong></p>
        <ul class="list-disc list-inside space-y-1 pl-1">
          <li><strong>Admin Module:</strong> Upload student details using an Excel file, create multiple-choice questions, add answer options, set correct answers, schedule tests with specific dates and times, and download student results.</li>
          <li><strong>Student Module:</strong> Students log in using their registration number, attend the test within the given time, and receive automatic evaluation after submission.</li>
        </ul>
        <p>The application is developed using <strong>HTML, CSS, JavaScript, Python, Flask, SQLite, and PostgreSQL (Neon Cloud Database)</strong>. The system reduces manual effort, improves accuracy, and provides a secure and efficient method for managing online aptitude assessments.</p>
      </div>
    `
  },
  {
    id: "book-buddy",
    title: "Book Buddy — Full Stack Python Web Application",
    category: "Full Stack Python Web App",
    description: "Book Buddy exists to build readers—and through them, thinkers. A living library and learning environment where reading is a relationship to be nurtured.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80",
    tech: ["Python", "Flask", "SQLite", "HTML5/CSS3", "REST API", "Git/GitHub"],
    website: "https://www.book-buddy.in/",
    linkedin: "https://www.linkedin.com/company/book-buddy-library-organization/",
    details: `
      <div class="space-y-3 font-sans text-xs sm:text-sm text-[#E6CCB2]/90 leading-relaxed">
        <p class="font-medium text-[#FFFBF7] leading-relaxed">
          <strong>Book Buddy</strong> exists to build readers—and through them, thinkers. At its heart, Book Buddy is a living library and a learning environment—one that invites children not only to read, but to linger with ideas. Here, reading is not treated as a task to be measured, but as a relationship to be nurtured. We focus on helping children form deep, enduring reading habits that grow naturally through choice, curiosity, and joy.
        </p>
        <p class="leading-relaxed">
          Beyond reading, we intentionally support learning in English and Communication, Mathematics, and Science through meaning and context. Children select their own books and are mentored to analyse ideas, articulate thoughts, and draw connections across disciplines. Learning is immersive and unfolds without performance pressure.
        </p>
        <div class="p-3 rounded-xl bg-[#2A1B12] border-l-4 border-l-[#D4A373] text-[#D4A373] font-semibold italic">
          "We believe that understanding grows best when children feel unhurried and respected."
        </div>
        <p class="leading-relaxed">
          Book Buddy is also a community anchored in shared learning. While children remain at the centre of everything we do, we are equally committed to creating room for adults to return to reading—to slow down, reflect, and continue learning alongside their children, thereby building reading journeys together.
        </p>
        <p class="font-semibold text-[#FFFBF7]">
          <strong>Our Vision:</strong> To make reading a habit, learning a pleasure, and stories a foundation for thoughtful, lifelong growth.
        </p>
      </div>
    `
  }
];

// --- TYPING ANIMATION ---
const typingRoles = [
  "Web Developer",
  "AI & Data Science Student",
  "Python & Flask Specialist",
  "Oracle Certified Associate"
];
let roleIdx = 0, charIdx = 0, isDeleting = false;

function typeEffect() {
  const target = document.getElementById("typing-text");
  if (!target) return;
  const currentRole = typingRoles[roleIdx];
  
  if (isDeleting) {
    target.textContent = currentRole.substring(0, charIdx - 1);
    charIdx--;
  } else {
    target.textContent = currentRole.substring(0, charIdx + 1);
    charIdx++;
  }

  let speed = isDeleting ? 40 : 80;
  if (!isDeleting && charIdx === currentRole.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % typingRoles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

// --- 3D AMBIENT STEAM & COFFEE EMBERS CANVAS ENGINE ---
let canvas, ctx, particles = [], mouse = { x: null, y: null, radius: 160 };

function init3DCanvas() {
  canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  ctx = canvas.getContext('2d');
  
  resizeCanvas();
  createParticles();

  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  animateCanvas();
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.z = Math.random() * 2 + 0.5; // Depth factor
    this.size = Math.random() * 2.8 + 1.2;
    this.baseX = this.x;
    this.baseY = this.y;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.6) * 0.45; // Subtle upward steam drift
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * this.z, 0, Math.PI * 2);
    // Warm vintage amber in dark mode, warm mocha steam in light mode
    const alpha = 0.4 * this.z;
    ctx.fillStyle = isDark ? `rgba(212, 163, 115, ${alpha})` : `rgba(140, 90, 60, ${alpha})`; 
    ctx.fill();
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Wrap-around canvas for gentle steam effect
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;

    // Mouse interactive attraction & parallax displacement
    if (mouse.x != null && mouse.y != null) {
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < mouse.radius) {
        let force = (mouse.radius - distance) / mouse.radius;
        let directionX = dx / distance;
        let directionY = dy / distance;
        this.x -= directionX * force * 2.2 * this.z;
        this.y -= directionY * force * 2.2 * this.z;
      }
    }
  }
}

function createParticles() {
  particles = [];
  const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 13000), 85);
  for (let i = 0; i < numberOfParticles; i++) {
    particles.push(new Particle());
  }
}

function connectParticles() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      let dx = particles[a].x - particles[b].x;
      let dy = particles[a].y - particles[b].y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 115) {
        let opacity = (1 - distance / 115) * 0.22;
        ctx.strokeStyle = isDark ? `rgba(198, 139, 89, ${opacity})` : `rgba(140, 90, 60, ${opacity})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
  }
  connectParticles();
  requestAnimationFrame(animateCanvas);
}

// --- VANILLA 3D CARD TILT ENGINE ---
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', handleTiltMove);
    card.addEventListener('mouseleave', handleTiltLeave);
    card.addEventListener('mouseenter', handleTiltEnter);
  });
}

function handleTiltMove(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg tilt
  const rotateY = ((x - centerX) / centerX) * 10;

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
}

function handleTiltLeave(e) {
  const card = e.currentTarget;
  card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  card.style.transition = `transform 0.5s ease`;
}

function handleTiltEnter(e) {
  const card = e.currentTarget;
  card.style.transition = `none`;
}

// --- SPOTLIGHT MOUSE TRACKING ENGINE ---
function initSpotlight() {
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// --- SCROLL REVEAL INTERSECTION OBSERVER ---
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}

// --- CERTIFICATE RENDER & FILTER ---
function renderCertificates(filter = "All") {
  const grid = document.getElementById("cert-grid");
  if (!grid) return;
  const list = filter === "All" ? certificates : certificates.filter(c => c.category === filter);
  
  grid.innerHTML = list.map((c, index) => `
    <div class="glass-panel spotlight-card tilt-card rounded-2xl p-6 flex flex-col justify-between space-y-4 group transition-all duration-300 reveal reveal-up delay-${(index % 3 + 1) * 100}">
      <div class="space-y-3 tilt-content">
        <div class="flex items-center justify-between">
          <span class="text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full ${c.badgeColor} shadow-md">
            ${c.badgeType}
          </span>
          <span class="text-xs text-[#D4A373]/80 font-mono">${c.date}</span>
        </div>
        <h4 class="font-serif font-bold text-base text-[#FFFBF7] group-hover:text-[#D4A373] transition-colors leading-snug">
          ${c.title}
        </h4>
        <p class="text-xs text-[#E6CCB2]/80 leading-relaxed">
          ${c.description}
        </p>
      </div>
      <div class="pt-4 border-t border-[#D4A373]/20 flex items-center justify-between tilt-content">
        <span class="text-xs font-semibold text-[#E6CCB2] flex items-center">
          <i data-lucide="award" class="w-4 h-4 text-[#D4A373] mr-1.5"></i>
          ${c.issuer}
        </span>
        <button onclick="openCertModal('${c.id}')" class="px-3.5 py-1.5 rounded-xl bg-[#D4A373]/15 text-[#D4A373] hover:bg-[#D4A373] hover:text-[#140C07] text-xs font-semibold transition-all flex items-center space-x-1.5 shadow-sm border border-[#D4A373]/30">
          <span>View</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    </div>
  `).join("");
  
  if (window.lucide) window.lucide.createIcons();
  init3DTilt();
  initSpotlight();
  initScrollReveal();
}

function filterCerts(category) {
  document.querySelectorAll("#cert-tabs button").forEach(btn => {
    btn.classList.remove("bg-[#D4A373]", "text-[#140C07]", "shadow-lg");
    btn.classList.add("glass-panel", "text-[#E6CCB2]");
  });
  if (window.event && window.event.currentTarget) {
    window.event.currentTarget.classList.remove("glass-panel", "text-[#E6CCB2]");
    window.event.currentTarget.classList.add("bg-[#D4A373]", "text-[#140C07]", "shadow-lg");
  }
  renderCertificates(category);
}

// --- MODALS ENGINE ---
function openCertModal(certId) {
  const c = certificates.find(item => item.id === certId);
  if (!c) return;
  const modal = document.getElementById("modal-container");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.innerHTML = `
    <div class="relative w-full max-w-4xl max-h-[90vh] glass-panel rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-[#D4A373]/30 animate-scale-up">
      <div class="p-4 border-b border-[#D4A373]/20 flex items-center justify-between bg-[#1C120C]/90">
        <div>
          <h3 class="font-serif font-bold text-lg text-[#FFFBF7]">${c.title}</h3>
          <p class="text-xs text-[#E6CCB2]/70">${c.issuer} • ${c.date}</p>
        </div>
        <button onclick="closeModal()" class="p-2 text-[#E6CCB2] hover:text-[#FFFBF7] rounded-xl bg-[#3D271D]/60 hover:bg-[#5C3D2E] transition-colors border border-[#D4A373]/30">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div class="flex-1 overflow-auto p-4 flex items-center justify-center bg-[#140C07]">
        ${c.type === 'image' 
          ? `<img src="${c.file}" alt="${c.title}" class="max-w-full max-h-[65vh] object-contain rounded-lg shadow-2xl border border-[#D4A373]/30" />`
          : `<iframe src="${c.file}" title="${c.title}" class="w-full h-[65vh] rounded-lg border border-[#D4A373]/30"></iframe>`}
      </div>
      <div class="p-4 border-t border-[#D4A373]/20 flex items-center justify-between bg-[#1C120C]/90">
        <span class="text-xs font-mono text-[#D4A373]">ID: ${c.certId}</span>
        <a href="${c.file}" download class="px-4 py-2 rounded-xl bg-gradient-to-r from-[#8C5A3C] to-[#C68B59] text-[#FFFBF7] font-semibold text-xs hover:from-[#9C6747] hover:to-[#D4A373] hover:text-[#140C07] transition-all shadow-lg flex items-center space-x-2 border border-[#D4A373]/40">
          <i data-lucide="download" class="w-4 h-4"></i>
          <span>Download Certificate</span>
        </a>
      </div>
    </div>
  `;
  if (window.lucide) window.lucide.createIcons();
}

function openProjectModal(projectId) {
  const p = projects.find(item => item.id === projectId);
  if (!p) return;
  const modal = document.getElementById("modal-container");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.innerHTML = `
    <div class="relative w-full max-w-3xl max-h-[90vh] glass-panel rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-[#D4A373]/30">
      <div class="p-4 border-b border-[#D4A373]/20 flex items-center justify-between bg-[#1C120C]/90">
        <div>
          <h3 class="font-serif font-bold text-lg text-[#FFFBF7]">${p.title}</h3>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/40">${p.category}</span>
        </div>
        <button onclick="closeModal()" class="p-2 text-[#E6CCB2] hover:text-[#FFFBF7] rounded-xl bg-[#3D271D]/60 hover:bg-[#5C3D2E] border border-[#D4A373]/30">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div class="flex-1 overflow-auto p-6 space-y-4 bg-[#140C07]">
        <img src="${p.image}" alt="${p.title}" class="w-full h-56 object-cover rounded-xl shadow-lg border border-[#D4A373]/30" />
        <p class="text-sm text-[#E6CCB2] leading-relaxed">${p.details}</p>
        <div class="flex flex-wrap gap-2 pt-2">
          ${p.tech.map(t => `<span class="text-xs font-mono px-3 py-1 rounded-lg bg-[#2A1B12] text-[#D4A373] border border-[#D4A373]/30">${t}</span>`).join('')}
        </div>
      </div>
      <div class="p-4 border-t border-[#D4A373]/20 flex flex-wrap items-center justify-end gap-2.5 bg-[#1C120C]/90">
        ${p.website ? `<a href="${p.website}" target="_blank" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#8C5A3C] to-[#C68B59] text-[#FFFBF7] font-semibold text-xs hover:to-[#D4A373] hover:text-[#140C07] flex items-center space-x-1.5 border border-[#D4A373]/30 shadow-md"><i data-lucide="globe" class="w-4 h-4"></i><span>Official Website</span></a>` : ''}
        ${p.demo ? `<a href="${p.demo}" target="_blank" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#8C5A3C] to-[#C68B59] text-[#FFFBF7] font-semibold text-xs hover:to-[#D4A373] hover:text-[#140C07] flex items-center space-x-1.5 border border-[#D4A373]/30 shadow-md"><i data-lucide="external-link" class="w-4 h-4"></i><span>Live Demo</span></a>` : ''}
        ${p.reportPdf ? `<a href="${p.reportPdf}" download class="px-3.5 py-2 rounded-xl bg-[#8C5A3C] text-[#FFFBF7] hover:bg-[#D4A373] hover:text-[#140C07] font-semibold text-xs flex items-center space-x-1.5 border border-[#D4A373]/40 shadow-md transition-all"><i data-lucide="file-text" class="w-4 h-4"></i><span>Project Report (PDF)</span></a>` : ''}
        ${p.pptx ? `<a href="${p.pptx}" download class="px-3.5 py-2 rounded-xl bg-[#8C5A3C] text-[#FFFBF7] hover:bg-[#D4A373] hover:text-[#140C07] font-semibold text-xs flex items-center space-x-1.5 border border-[#D4A373]/40 shadow-md transition-all"><i data-lucide="presentation" class="w-4 h-4"></i><span>AI Stock Presentation (PPTX)</span></a>` : ''}
        ${p.linkedin ? `<a href="${p.linkedin}" target="_blank" class="px-3.5 py-2 rounded-xl bg-[#0A66C2]/20 text-[#70B5F9] border border-[#0A66C2]/40 hover:bg-[#0A66C2] hover:text-[#FFFBF7] font-semibold text-xs flex items-center space-x-1.5 transition-all shadow-md"><svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg><span>LinkedIn Profile</span></a>` : ''}
        ${p.github ? `<a href="${p.github}" target="_blank" class="px-3.5 py-2 rounded-xl bg-[#3D271D] text-[#E6CCB2] hover:text-[#FFFBF7] font-semibold text-xs border border-[#D4A373]/30 flex items-center space-x-1.5 shadow-md"><svg class="w-4 h-4 fill-current text-[#D4A373]" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg><span>Source Code</span></a>` : ''}
      </div>
    </div>
  `;
  if (window.lucide) window.lucide.createIcons();
}

function openResumeModal() {
  const modal = document.getElementById("modal-container");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.innerHTML = `
    <div class="relative w-full max-w-4xl max-h-[92vh] glass-panel rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-[#D4A373]/30">
      <div class="p-4 border-b border-[#D4A373]/20 flex items-center justify-between bg-[#1C120C]/90">
        <h3 class="font-serif font-bold text-lg text-[#FFFBF7]">Harish D - Digital Resume</h3>
        <button onclick="closeModal()" class="p-2 text-[#E6CCB2] hover:text-[#FFFBF7] rounded-xl bg-[#3D271D]/60 hover:bg-[#5C3D2E] border border-[#D4A373]/30">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div class="flex-1 overflow-auto p-6 bg-[#140C07] space-y-6">
        <iframe src="./Harish_Resume.pdf" title="Harish Resume PDF" class="w-full h-[65vh] rounded-xl border border-[#D4A373]/30"></iframe>
      </div>
      <div class="p-4 border-t border-[#D4A373]/20 flex items-center justify-between bg-[#1C120C]/90">
        <span class="text-xs text-[#D4A373] font-mono">Official PDF Document</span>
        <a href="./Harish_Resume.pdf" download class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8C5A3C] to-[#C68B59] text-[#FFFBF7] font-semibold text-xs hover:to-[#D4A373] hover:text-[#140C07] transition-all shadow-lg flex items-center space-x-2 border border-[#D4A373]/40">
          <i data-lucide="download" class="w-4 h-4"></i>
          <span>Download Resume PDF</span>
        </a>
      </div>
    </div>
  `;
  if (window.lucide) window.lucide.createIcons();
}

function closeModal() {
  const modal = document.getElementById("modal-container");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.innerHTML = "";
}

// --- THEME TOGGLE (LIGHT LATTE VS DARK ESPRESSO) ---
let isDark = true;
function toggleTheme() {
  isDark = !isDark;
  const root = document.documentElement;
  const desktopIcon = document.getElementById("theme-icon");
  const mobileIcon = document.getElementById("mobile-theme-icon");

  if (isDark) {
    root.classList.remove("light-theme");
    root.classList.add("dark");
    if (desktopIcon) desktopIcon.setAttribute("data-lucide", "moon");
    if (mobileIcon) mobileIcon.setAttribute("data-lucide", "moon");
  } else {
    root.classList.add("light-theme");
    root.classList.remove("dark");
    if (desktopIcon) desktopIcon.setAttribute("data-lucide", "sun");
    if (mobileIcon) mobileIcon.setAttribute("data-lucide", "sun");
  }

  if (window.lucide) window.lucide.createIcons();
}

function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  if (menu) menu.classList.toggle("hidden");
}

// --- CONTACT FORM ---
function handleContactSubmit(e) {
  if (e) e.preventDefault();
  const toast = document.getElementById("toast-container");
  if (!toast) return;
  toast.innerHTML = `
    <div class="px-6 py-4 rounded-xl shadow-2xl bg-[#5C3D2E] text-[#FFFBF7] border border-[#D4A373]/50 flex items-center space-x-3 animate-bounce">
      <i data-lucide="check-circle" class="w-6 h-6 text-[#D4A373]"></i>
      <span class="font-medium text-sm">Thank you! Harish has received your message.</span>
    </div>
  `;
  if (window.lucide) window.lucide.createIcons();
  const contactName = document.getElementById("contact-name");
  const contactEmail = document.getElementById("contact-email");
  const contactSubject = document.getElementById("contact-subject");
  const contactMessage = document.getElementById("contact-message");
  if (contactName) contactName.value = "";
  if (contactEmail) contactEmail.value = "";
  if (contactSubject) contactSubject.value = "";
  if (contactMessage) contactMessage.value = "";
  setTimeout(() => { toast.innerHTML = ""; }, 5000);
}

// Active sidebar scrollspy
function initSidebarScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".sidebar-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

// Initialize all features on DOM load
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  
  typeEffect();
  renderCertificates();
  init3DCanvas();
  init3DTilt();
  initSpotlight();
  initScrollReveal();
  initSidebarScrollSpy();

  refreshIcons();
});

window.addEventListener("load", refreshIcons);
setTimeout(refreshIcons, 300);
setTimeout(refreshIcons, 1000);


