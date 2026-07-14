import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail, Terminal, Cpu, Globe, Code, BookOpen, Award, MapPin, ArrowRight, FileText, Twitter, Menu, X, ChevronUp, Briefcase, Trophy, Wrench, Youtube } from 'lucide-react';
import AsciiFluid from './components/AsciiFluid';
import GlitchText from './components/GlitchText';
import Chatbot from './components/Chatbot';
import TerminalMockup from './components/TerminalMockup';


const projects = [
  {
    id: "01",
    title: "UAV_THREAT_CLASSIFIER",
    category: "FPGA / DEFENSE",
    description: "Real-time UAV threat classifier using lightweight quantized CNN on AMD Xilinx FPGA (Zynq-7000). Achieved 93.97% accuracy with ~1.2 µs latency. Submitted to BITS Pilani AMD/Xilinx FPGA Hackathon 2026.",
    link: "https://github.com/hrishikesh-reddi/fpga-radar-uav-classifier",
    tech: ["AMD Xilinx FPGA", "hls4ml", "CNN", "FMCW Radar"],
    image: "https://picsum.photos/seed/uav/800/450",
    type: "ai"
  },
  {
    id: "02",
    title: "CIFAR10_ANNOTATOR",
    category: "ML RESEARCH",
    description: "Built a deep neural network to predict full human annotator label distributions for CIFAR-10 images using the CIFAR-10H dataset (~50 human judgments per image), comparing KL, JS, and custom composite losses.",
    link: "https://github.com/ManasBalabhadra23/DNN_Rishi",
    tech: ["PyTorch", "ResNet", "KL Divergence", "Grad-CAM"],
    image: "https://picsum.photos/seed/cifar10/800/450",
    type: "ai"
  },
  {
    id: "03",
    title: "MOVIEMATE",
    category: "RAG / GENAI",
    description: "Conversational movie discovery chatbot using RAG pipeline with FAISS vector retrieval over IMDB metadata embeddings and LLM-based response generation.",
    link: "https://github.com/hrishikesh-reddi/NLP_MovieMate",
    tech: ["RAG", "FAISS", "LangChain", "LLM", "Gradio"],
    image: "https://picsum.photos/seed/moviemate/800/450",
    type: "ai"
  },
  {
    id: "04",
    title: "HIVE_COLONY",
    category: "FULL STACK PLATFORM",
    description: "Developer and builder platform for collaboration, project sharing, and technical connections with real-time features and authentication.",
    link: "https://hive-colony.vercel.app/",
    tech: ["React", "Node.js", "MERN Stack", "Real-Time"],
    image: "https://picsum.photos/seed/hive/800/450",
    video: "https://www.youtube.com/watch?v=H6defYGiGt4",
    type: "web"
  },
  {
    id: "05",
    title: "ECO_TRACKER",
    category: "AI / SUSTAINABILITY",
    description: "Automated household CO2 emission estimation by processing utility bill images with PaddleOCR and Gemini-based structured data extraction across electricity, water, and GPS travel data.",
    link: "https://footprints-tracking-main-9p653f8i1.vercel.app/report",
    tech: ["React", "FastAPI", "PaddleOCR", "Gemini API"],
    image: "https://picsum.photos/seed/eco/800/450",
    video: "https://www.youtube.com/watch?v=AS52tUhEJ0w",
    type: "ai"
  },
  {
    id: "06",
    title: "FOODHUB",
    category: "WEB APPLICATION",
    description: "Full-stack food ordering and restaurant discovery platform with menu browsing, cart management, and seamless checkout experience.",
    link: "#",
    tech: ["React", "Node.js", "Full Stack", "UI/UX"],
    image: "https://picsum.photos/seed/foodhub/800/450",
    video: "https://www.youtube.com/watch?v=aONZawluz6w",
    type: "web"
  },
  {
    id: "07",
    title: "QUANTUM_PHARMA",
    category: "RESEARCH PLATFORM",
    description: "Pharmaceutical research platform designed to streamline drug discovery processes with chemical compound database management.",
    link: "https://quantum-pharma-discovery-platform-nine.vercel.app/",
    tech: ["Database", "Search Algorithms", "Web Dev"],
    image: "https://picsum.photos/seed/pharma/800/450",
    video: "https://www.youtube.com/watch?v=RsG93hbh8j4",
    type: "web"
  }
];

const aiProjects = projects.filter(p => p.type === "ai");
const webProjects = projects.filter(p => p.type === "web");

const freelance = [
  {
    id: "FR_01",
    title: "SS_RUBBERS_WEBSITE",
    category: "FREELANCE / WEB",
    description: "Corporate website for an ISO 9001:2015-certified rubber and polymer components manufacturer serving Defence, Power, Marine, and Industrial clients.",
    link: "#",
    tech: ["Web Design", "Corporate", "Responsive"],
    image: "https://picsum.photos/seed/rubbers/800/450",
    video: "https://www.youtube.com/watch?v=QMvI69qFthA"
  },
  {
    id: "FR_02",
    title: "INTERIOR_DESIGN_STUDIO",
    category: "FREELANCE / WEB",
    description: "Modern, responsive website for an interior design studio showcasing portfolio galleries, services, and client enquiries with a clean, visual-first layout.",
    link: "#",
    tech: ["Web Design", "Responsive", "UI/UX"],
    image: "https://picsum.photos/seed/interior/800/450",
    video: "https://www.youtube.com/watch?v=3Od8sLpeD_M"
  },
  {
    id: "FR_03",
    title: "DOCTOR_CLINIC_WEBSITE",
    category: "FREELANCE / WEB",
    description: "Professional website for a medical practice featuring doctor profiles, service listings, and online appointment enquiries with an accessible, trustworthy design.",
    link: "#",
    tech: ["Web Design", "Responsive", "Healthcare"],
    image: "https://picsum.photos/seed/doctor/800/450",
    video: "https://www.youtube.com/watch?v=frILtYXEXRE"
  },
];

const internships = [
  {
    id: "EXP_01",
    title: "FULL STACK DEVELOPER INTERN",
    category: "CODEVIVIFY / T-HUB",
    description: "Building production-grade web applications and digital solutions for enterprise clients. Developing full-stack web applications spanning React frontend, Node.js/Express backend, database design, and REST API integration in production environments.",
    link: "#",
    tech: ["React", "Node.js", "Express", "REST APIs", "Database Design"],
    image: "https://picsum.photos/seed/codevivify/800/450",
    htmlId: "codevivify",
    video: "https://www.youtube.com/watch?v=mIy3KOFrVcA"
  },
  {
    id: "EXP_02",
    title: "AI RESEARCH & PRODUCT INNOVATION INTERN",
    category: "MARVIST CONSULTING / SUMMER 2024",
    description: "Researched emerging AI technologies, LLM applications, AI agents, and automation tools to identify practical business and digital product opportunities. Conducted technology scouting and competitive research on newly launched AI products, documenting tools and insights for organizational decision-making.",
    link: "#",
    tech: ["AI Research", "LLM Applications", "Automation", "Competitive Analysis"],
    image: "https://picsum.photos/seed/marvist/800/450",
    htmlId: "marvist"
  },
  {
    id: "EXP_03",
    title: "STARTUP ECOSYSTEM — LEDGERMIND",
    category: "T-HUB / ENTREPRENEURSHIP",
    description: "Co-founded and pitched LedgerMind, an early-stage startup concept, at T-Hub — one of India's largest startup incubators and innovation ecosystems. Gained access to T-Hub's founder and builder community, engaging with fellow entrepreneurs through workshops, hackathons, and startup events, and staying connected via an online community platform to exchange ideas and explore new ventures.",
    link: "#",
    tech: ["Startup Pitch", "Product Ideation", "Networking", "Community"],
    image: "https://picsum.photos/seed/thub/800/450",
    htmlId: "thub"
  },
];

const hackathons = [
  {
    id: "HACK_04",
    title: "ISRO POLLUTION ANALYSIS",
    category: "HACKATHON / SMART INDIA",
    description: "Developed an ML model to estimate particulate matter pollution using real ISRO-sourced satellite datasets, with interactive prediction visualizations rendered on a custom canvas.",
    link: "#",
    tech: ["ML", "Data Visualization", "ISRO Datasets"],
    image: "https://picsum.photos/seed/pollution/800/450"
  },
  {
    id: "HACK_01",
    title: "BICOPTER UAV CONCEPT",
    category: "IIT HYDERABAD HACKATHON",
    description: "Designed and prototyped a 3D bicopter UAV simulation model, focusing on aerodynamic efficiency, structural stability, and virtual performance analysis using CAD and simulation tools.",
    link: "#",
    tech: ["3D Modelling", "Simulation", "UAV Design"],
    image: "https://picsum.photos/seed/drone/800/450"
  },
  {
    id: "HACK_02",
    title: "AI SIGN LANGUAGE TRANSLATOR",
    category: "CBIT HACKATHON / ROUND 3",
    description: "Reached Round 3. Developed an AI-powered sign language translation system combining computer vision and speech-to-text models to improve accessibility for the hearing impaired.",
    link: "#",
    tech: ["NLP", "Computer Vision", "Python", "AI"],
    image: "https://picsum.photos/seed/signlang/800/450"
  },
  {
    id: "HACK_03",
    title: "CYBERSECURITY CHALLENGE",
    category: "SHELLSHOCK CTF / ROUND 1",
    description: "Competed in a CTF-style cybersecurity challenge, successfully identifying and exploiting web vulnerabilities including SQL injection and Insecure Direct Object Reference (IDOR) to capture flags.",
    link: "#",
    tech: ["Cybersecurity", "SQLi", "IDOR", "Web Sec"],
    image: "https://picsum.photos/seed/cyber/800/450"
  },
];

const workshops = [
  {
    id: "EXP_03",
    title: "APPLIED ML WORKSHOP",
    category: "IIIT HYDERABAD / 24 WEEKS",
    description: "On-campus intensive workshop led by IIIT Hyderabad faculty covering supervised/unsupervised learning, model evaluation, and feature engineering. Hands-on sessions every Sunday with Python, NumPy, Pandas, Scikit-learn, and Jupyter Notebook.",
    link: "#",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Jupyter"],
    image: "https://picsum.photos/seed/iiit/800/450",
    htmlId: "iiit-workshop"
  },
];

const ProjectCard: React.FC<{ project: typeof projects[number] }> = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <a
        href={project.link}
        target={project.link.startsWith('http') ? "_blank" : "_self"}
        rel={project.link.startsWith('http') ? "noopener noreferrer" : undefined}
        className="block group cursor-pointer"
      >
        <div className="aspect-video bg-white/5 border border-white/10 mb-6 relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover terminal-img opacity-80 group-hover:opacity-100"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-colors duration-500" />
          <div className="absolute top-4 left-4 bg-black/80 px-2 py-1 text-[10px] border border-white/10 text-terminal-green">
            {project.category}
          </div>
          <div className="absolute inset-0 bg-terminal-green/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out pointer-events-none" />
        </div>

        <div className="flex justify-between items-start border-t border-white/10 pt-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-terminal-green text-xs font-bold">{project.id}</span>
              <h3 className="text-xl font-bold group-hover:text-terminal-green transition-colors">{project.title}</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4 max-w-xs">{project.description}</p>
            <div className="flex gap-2 flex-wrap">
              {project.tech.map(t => (
                <span key={t} className="text-[10px] border border-white/10 px-2 py-1 text-gray-500">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-terminal-green transition-colors" />
        </div>
      </a>
      {project.video && (
        <a
          href={project.video}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-terminal-green border border-terminal-green/40 px-3 py-2 hover:bg-terminal-green hover:text-black transition-colors"
        >
          <Youtube className="w-4 h-4" /> WATCH DEMO
        </a>
      )}
    </motion.div>
  );
};

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [activeSection, setActiveSection] = useState('index');
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const sections = ['index', 'internships', 'freelance', 'projects', 'hackathons', 'contact'];
    const handleScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
        setShowBackTop(scrollTop > 400);

        for (let i = sections.length - 1; i >= 0; i--) {
          const el = document.getElementById(sections[i]);
          if (el && scrollTop >= el.offsetTop - 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const navLinks = useMemo(() => [
    { href: '#index', label: 'HOME', id: 'index' },
    { href: '#internships', label: 'INTERNSHIPS', id: 'internships' },
    { href: '#freelance', label: 'FREELANCE', id: 'freelance' },
    { href: '#projects', label: 'PROJECTS', id: 'projects' },
    { href: '#hackathons', label: 'HACKATHONS', id: 'hackathons' },
    { href: 'https://blogs-pi-gilt.vercel.app', label: 'BLOG', id: 'blog', external: true },
    { href: '#contact', label: 'CONTACT', id: 'contact' },
  ], []);

  return (
    <div className="min-h-screen bg-terminal-black text-terminal-white selection:bg-terminal-green selection:text-terminal-black font-mono relative">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-white/5">
        <motion.div
          className="h-full bg-terminal-green"
          style={{ width: `${scrollProgress}%` }}
          transition={{ ease: 'linear' }}
        />
      </div>

      <div className="scanline" />
      <Chatbot />

      {/* Technical Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px),
                            linear-gradient(to bottom, #333 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-[2px] left-0 right-0 z-40 flex justify-between items-center px-6 md:px-10 py-4 border-b border-terminal-green/20 bg-black/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Code className="w-6 h-6 text-[#f7d13b]" />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 text-sm tracking-widest">
          {navLinks.map(link => (
            <a
              key={link.id}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={`pb-1.5 transition-colors border-b-2 ${
                activeSection === link.id
                  ? 'text-[#f7d13b] border-[#f7d13b]'
                  : 'text-terminal-white/70 border-transparent hover:text-[#f7d13b] hover:border-[#f7d13b]/50'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-terminal-green p-1"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[57px] left-0 right-0 z-30 bg-black/95 border-b border-terminal-green/30 backdrop-blur-md flex flex-col py-6 px-8 gap-5"
          >
            {navLinks.map(link => (
              <a
                key={link.id}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm tracking-widest text-terminal-white/80 hover:text-terminal-green transition-colors py-1 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="index" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-12">
        {/* Background ASCII Fluid */}
        <div className="absolute inset-0 z-0 opacity-[0.13]">
          <AsciiFluid />
        </div>

        <div className="absolute inset-0 z-0 pointer-events-none opacity-45"
          style={{
            backgroundImage: 'radial-gradient(circle, #00ff4122 1px, transparent 1.5px)',
            backgroundSize: '16px 16px',
          }}
        />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_70%_48%,rgba(0,255,65,0.18),transparent_28%),linear-gradient(90deg,#000_0%,rgba(0,0,0,0.92)_38%,rgba(0,0,0,0.62)_100%)]" />

        <div className="z-10 flex flex-col lg:flex-row items-center justify-between max-w-[1480px] mx-auto px-6 md:px-10 w-full gap-10 lg:gap-6">

          {/* ── LEFT COLUMN ── */}
          <div className="flex flex-col gap-7 max-w-[560px] w-full lg:pt-10">

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <p className="text-terminal-green font-mono text-base sm:text-xl mb-3 tracking-widest">HELLO, I AM</p>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[86px] font-black tracking-tight leading-[0.95] uppercase">
                <span className="text-[#f5f4e8] block">HRISHIKESH</span>
                <span className="text-[#f5f4e8] block">REDDY</span>
                <span className="text-terminal-green block"><GlitchText text="GAVINOLLA" /></span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-300/85 text-base sm:text-lg leading-relaxed font-mono max-w-[520px]"
            >
              Every few weeks, there's a new model that changes everything — Claude, Kimi, Qwen, Grok.
              I'm the one staying up late to see what it can actually do. I build with whatever works,
              ship fast, and chase the things that make people go "wait, that's possible now?"
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-3 text-terminal-green text-base font-mono"
            >
              <MapPin className="w-4 h-4" />
              <span>Hyderabad, India</span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 pt-2"
            >
              <a
                href="#projects"
                className="group relative px-8 py-4 bg-terminal-green text-terminal-black border border-terminal-green font-bold text-base hover:bg-terminal-white hover:text-terminal-black transition-all inline-flex items-center justify-center gap-3"
              >
                VIEW PROJECTS <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 border border-terminal-green/30 translate-x-1 translate-y-1 -z-10" />
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border border-terminal-green/30 text-base font-bold hover:border-terminal-green hover:text-terminal-green transition-colors inline-flex items-center justify-center gap-3 bg-black/35"
              >
                CONTACT ME <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN – Animated terminal mockup ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative flex-shrink-0 w-full lg:flex-1 max-w-[780px]"
          >
            <TerminalMockup />
          </motion.div>
        </div>

        {/* Social icons bottom right – matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="absolute bottom-8 right-4 sm:right-8 flex gap-2 sm:gap-4 z-10"
        >
          {[
            { href: "https://github.com/hrishikesh-reddi", icon: <Github className="w-5 h-5" /> },
            { href: "http://www.linkedin.com/in/gavinolla-hrishikesh-reddy-b3b800277/", icon: <Linkedin className="w-5 h-5" /> },
            { href: "mailto:hrishikeshreddyg@gmail.com", icon: <Mail className="w-5 h-5" /> },
            { href: "https://www.youtube.com/@HrishikeshReddyGavinolla-j6k", icon: <Youtube className="w-5 h-5" /> },
            { href: "https://blogs-pi-gilt.vercel.app", icon: <FileText className="w-5 h-5" /> },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-12 sm:h-12 border border-terminal-green/50 bg-black/70 flex items-center justify-center text-terminal-green hover:border-terminal-green hover:bg-terminal-green/10 transition-all"
            >
              {s.icon}
            </a>
          ))}
        </motion.div>
      </section>

      {/* Internships Section */}
      <section id="internships" className="py-24 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 border-b border-white/10 pb-4 gap-2">
            <div className="flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-terminal-green" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">INTERNSHIPS</h2>
                <p className="text-gray-500 text-xs">PROFESSIONAL EXPERIENCE</p>
              </div>
            </div>
            <div className="text-xs text-terminal-green hidden sm:block">
              [{internships.length}] RECORDS FOUND
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {internships.map((exp) => (
              <motion.div
                key={exp.id}
                id={exp.htmlId}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="scroll-mt-32"
              >
                <div className="block group cursor-pointer">
                  <div className="aspect-video bg-white/5 border border-white/10 mb-6 relative overflow-hidden">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover terminal-img opacity-80 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute top-4 left-4 bg-black/80 px-2 py-1 text-[10px] border border-white/10 text-terminal-green">
                      {exp.category}
                    </div>
                    <div className="absolute inset-0 bg-terminal-green/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out pointer-events-none" />
                  </div>
                  <div className="flex justify-between items-start border-t border-white/10 pt-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-terminal-green text-xs font-bold">{exp.id}</span>
                        <h3 className="text-xl font-bold group-hover:text-terminal-green transition-colors">{exp.title}</h3>
                      </div>
                      <p className="text-gray-400 text-sm mb-4 max-w-xs">{exp.description}</p>
                      <div className="flex gap-2 flex-wrap">
                        {exp.tech.map(t => (
                          <span key={t} className="text-[10px] border border-white/10 px-2 py-1 text-gray-500">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    {exp.link !== "#" && <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-terminal-green transition-colors" />}
                  </div>
                </div>
                {exp.video && (
                  <a
                    href={exp.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-terminal-green border border-terminal-green/40 px-3 py-2 hover:bg-terminal-green hover:text-black transition-colors"
                  >
                    <Youtube className="w-4 h-4" /> WATCH DEMO
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Freelance Section */}
      {freelance.length > 0 && (
        <section id="freelance" className="py-24 bg-white/5 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Wrench className="w-6 h-6 text-terminal-green" />
                <div>
                  <h2 className="text-3xl font-bold mb-2">FREELANCE</h2>
                  <p className="text-gray-500 text-xs">CLIENT & CONTRACT WORK</p>
                </div>
              </div>
              <div className="text-xs text-terminal-green">
                [{freelance.length}] RECORDS FOUND
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
              {freelance.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <a
                    href={item.link}
                    target={item.link.startsWith('http') ? "_blank" : "_self"}
                    rel={item.link.startsWith('http') ? "noopener noreferrer" : undefined}
                    className="block group cursor-pointer"
                  >
                    <div className="aspect-video bg-white/5 border border-white/10 mb-6 relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover terminal-img opacity-80 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-colors duration-500" />
                      <div className="absolute top-4 left-4 bg-black/80 px-2 py-1 text-[10px] border border-white/10 text-terminal-green">
                        {item.category}
                      </div>
                      <div className="absolute inset-0 bg-terminal-green/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out pointer-events-none" />
                    </div>
                    <div className="flex justify-between items-start border-t border-white/10 pt-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-terminal-green text-xs font-bold">{item.id}</span>
                          <h3 className="text-xl font-bold group-hover:text-terminal-green transition-colors">{item.title}</h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-4 max-w-xs">{item.description}</p>
                        <div className="flex gap-2 flex-wrap">
                          {item.tech.map(t => (
                            <span key={t} className="text-[10px] border border-white/10 px-2 py-1 text-gray-500">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-terminal-green transition-colors" />
                    </div>
                  </a>
                  {item.video && (
                    <a
                      href={item.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-terminal-green border border-terminal-green/40 px-3 py-2 hover:bg-terminal-green hover:text-black transition-colors"
                    >
                      <Youtube className="w-4 h-4" /> WATCH DEMO
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 border-b border-white/10 pb-4 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">PROJECTS</h2>
            <p className="text-gray-500 text-xs">ACADEMIC & PERSONAL</p>
          </div>
        </div>

        {/* AI / ML Projects */}
        <div className="flex items-center gap-3 mb-10">
          <Cpu className="w-5 h-5 text-terminal-green" />
          <h3 className="text-xl font-bold tracking-widest">AI / ML</h3>
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {aiProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Web Development Projects */}
        <div className="flex items-center gap-3 mb-10 mt-24">
          <Globe className="w-5 h-5 text-terminal-green" />
          <h3 className="text-xl font-bold tracking-widest">WEB DEVELOPMENT</h3>
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {webProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Hackathons Section */}
      <section id="hackathons" className="py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 border-b border-white/10 pb-4 gap-2">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-terminal-green" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">HACKATHONS</h2>
                <p className="text-gray-500 text-xs">COMPETITIONS & CTF CHALLENGES</p>
              </div>
            </div>
            <div className="text-xs text-terminal-green hidden sm:block">
              [{hackathons.length}] RECORDS FOUND
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {hackathons.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="block group cursor-pointer">
                  <div className="aspect-video bg-white/5 border border-white/10 mb-6 relative overflow-hidden">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover terminal-img opacity-80 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute top-4 left-4 bg-black/80 px-2 py-1 text-[10px] border border-white/10 text-terminal-green">
                      {exp.category}
                    </div>
                    <div className="absolute inset-0 bg-terminal-green/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out pointer-events-none" />
                  </div>
                  <div className="flex justify-between items-start border-t border-white/10 pt-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-terminal-green text-xs font-bold">{exp.id}</span>
                        <h3 className="text-xl font-bold group-hover:text-terminal-green transition-colors">{exp.title}</h3>
                      </div>
                      <p className="text-gray-400 text-sm mb-4 max-w-xs">{exp.description}</p>
                      <div className="flex gap-2 flex-wrap">
                        {exp.tech.map(t => (
                          <span key={t} className="text-[10px] border border-white/10 px-2 py-1 text-gray-500">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    {exp.link !== "#" && <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-terminal-green transition-colors" />}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      {workshops.length > 0 && (
        <section className="py-24 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 border-b border-white/10 pb-4 gap-2">
              <div className="flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-terminal-green" />
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-2">WORKSHOPS</h2>
                  <p className="text-gray-500 text-xs">TRAINING & CERTIFICATIONS</p>
                </div>
              </div>
              <div className="text-xs text-terminal-green hidden sm:block">
                [{workshops.length}] RECORDS FOUND
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
              {workshops.map((item) => (
                <motion.div
                  key={item.id}
                  id={item.htmlId}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="scroll-mt-32"
                >
                  <div className="block group cursor-pointer">
                    <div className="aspect-video bg-white/5 border border-white/10 mb-6 relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover terminal-img opacity-80 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-colors duration-500" />
                      <div className="absolute top-4 left-4 bg-black/80 px-2 py-1 text-[10px] border border-white/10 text-terminal-green">
                        {item.category}
                      </div>
                      <div className="absolute inset-0 bg-terminal-green/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out pointer-events-none" />
                    </div>
                    <div className="flex justify-between items-start border-t border-white/10 pt-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-terminal-green text-xs font-bold">{item.id}</span>
                          <h3 className="text-xl font-bold group-hover:text-terminal-green transition-colors">{item.title}</h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-4 max-w-xs">{item.description}</p>
                        <div className="flex gap-2 flex-wrap">
                          {item.tech.map(t => (
                            <span key={t} className="text-[10px] border border-white/10 px-2 py-1 text-gray-500">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Section */}
      <section className="py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">BLOG</h2>
              <p className="text-gray-500 text-xs">TECHNICAL WRITING & DEEP DIVES</p>
            </div>
            <a
              href="https://blogs-pi-gilt.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-terminal-green hover:underline flex items-center gap-1 border border-terminal-green/30 px-3 py-1.5 hover:bg-terminal-green/10 transition-colors self-start"
            >
              VIEW ALL POSTS <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "LLMs Uncensored",
                tag: "LLM Security",
                date: "Mar 2025",
                excerpt: "How researchers break, bend, and retrain language models — prompt injection, jailbreaks, and the world of uncensored fine-tuning.",
                url: "https://blogs-pi-gilt.vercel.app/transmissions/llms-uncensored",
              },
              {
                title: "The Agentic Revolution",
                tag: "Agents",
                date: "Feb 2025",
                excerpt: "Beyond chatbots — how OpenAI, LangChain, and n8n are rewiring industry workflows with autonomous agentic pipelines.",
                url: "https://blogs-pi-gilt.vercel.app/transmissions/the-agentic-revolution",
              },
              {
                title: "The CLI Coding Revolution",
                tag: "Dev Tools",
                date: "Apr 2025",
                excerpt: "Claude Code, Cursor CLI, Gemini CLI — why the terminal is beating the IDE and what it means for software.",
                url: "https://blogs-pi-gilt.vercel.app/transmissions/the-cli-coding-revolution",
              },
              {
                title: "MCP — The USB-C of AI Agents",
                tag: "Protocol",
                date: "Apr 2026",
                excerpt: "Model Context Protocol standardizes how AI connects to tools. From Anthropic's lab to Linux Foundation — why MCP is everywhere.",
                url: "https://blogs-pi-gilt.vercel.app/transmissions/mcp-the-usb-c-of-ai-agents",
              },
              {
                title: "RAG in 2026 — Production Patterns",
                tag: "Gen AI",
                date: "Jul 2026",
                excerpt: "Naive RAG is dead. Chunking strategies, hybrid search, re-ranking, and evaluation — what production RAG actually looks like.",
                url: "https://blogs-pi-gilt.vercel.app/transmissions/rag-in-2026",
              },
              {
                title: "Open Source vs Closed Source AI",
                tag: "Industry",
                date: "Jun 2026",
                excerpt: "DeepSeek trained for $6M. Llama 4 is free. The balance of power in AI is shifting — and it changes everything.",
                url: "https://blogs-pi-gilt.vercel.app/transmissions/open-source-vs-closed-source-ai",
              },
            ].map((post, i) => (
              <motion.a
                key={i}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group block border border-white/10 bg-white/[0.02] p-6 hover:border-terminal-green transition-colors relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4 text-terminal-green" />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] border border-terminal-green/30 px-2 py-0.5 text-terminal-green font-bold tracking-widest">{post.tag}</span>
                  <span className="text-[10px] text-gray-500">{post.date}</span>
                </div>
                <h4 className="text-lg font-bold mb-2 group-hover:text-terminal-green transition-colors">{post.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{post.excerpt}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Certifications */}
      <section className="py-24 border-b border-white/10 bg-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">

            {/* Awards */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <Award className="w-5 h-5 text-terminal-green" />
                <h3 className="text-xl font-bold">AWARDS_AND_ACHIEVEMENTS</h3>
              </div>
              <div className="space-y-8">
                <div className="relative pl-6 border-l border-white/10">
                  <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-terminal-black border border-terminal-green rounded-full" />
                  <span className="text-xs text-terminal-green mb-1 block">2025</span>
                  <h4 className="text-lg font-bold">AI Hackathon Winner</h4>
                  <p className="text-sm text-gray-400 mb-2">Mahindra University</p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Built a multimodal AI web tool using Google Gemini API with support for text, images, audio, and custom features like dashboards and history.
                  </p>
                </div>
                <div className="relative pl-6 border-l border-white/10">
                  <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-terminal-black border border-white/30 rounded-full" />
                  <span className="text-xs text-gray-500 mb-1 block">2025</span>
                  <h4 className="text-lg font-bold">Quantum Computing Hackathon — 3rd Prize</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Solved quantum logic and circuit problems in Python/Qiskit through Google Colab.
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <BookOpen className="w-5 h-5 text-terminal-green" />
                <h3 className="text-xl font-bold">CERTIFICATIONS</h3>
              </div>
              <div className="space-y-6">
                <div className="bg-terminal-black border border-white/10 p-6 hover:border-terminal-green transition-colors">
                  <h4 className="font-bold mb-1">Applied ML Workshop — IIIT Hyderabad</h4>
                  <p className="text-xs text-gray-500 mb-2">IIIT Hyderabad | 24 Weeks</p>
                  <p className="text-xs text-gray-400">On-campus intensive workshop covering supervised/unsupervised learning, model evaluation, and feature engineering with Python, NumPy, Pandas, and Scikit-learn.</p>
                </div>
                <div className="bg-terminal-black border border-white/10 p-6 hover:border-terminal-green transition-colors">
                  <h4 className="font-bold mb-1">Career Essentials in AI</h4>
                  <p className="text-xs text-gray-500 mb-2">Microsoft & LinkedIn</p>
                  <p className="text-xs text-gray-400">Verified foundational knowledge in AI, industry use cases, and ethical considerations.</p>
                </div>
                <div className="bg-terminal-black border border-white/10 p-6 hover:border-terminal-green transition-colors">
                  <h4 className="font-bold mb-1">Introduction to Model Context Protocol (MCP)</h4>
                  <p className="text-xs text-gray-500 mb-2">Anthropic | 2026</p>
                  <p className="text-xs text-gray-400">Learned how AI models integrate with external tools, APIs, and data sources.</p>
                </div>
                <div className="bg-terminal-black border border-white/10 p-6 hover:border-terminal-green transition-colors">
                  <h4 className="font-bold mb-1">MATLAB Certification</h4>
                  <p className="text-xs text-gray-500 mb-2">MathWorks | March 2025</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 text-terminal-green border border-terminal-green/30 px-3 py-1 rounded-full text-xs bg-terminal-green/5 mb-8">
            <Mail className="w-3 h-3" />
            <span>CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">LET'S CONNECT</h2>
          <p className="text-gray-400 mb-12 max-w-lg">
            I'm open to any opportunity where I can learn, build, and contribute — whether it's software engineering, AI/ML, product development, or something entirely new.
            If you're working on something interesting and need someone who's curious and eager to ship, let's talk.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
            {/* Email Card */}
            <a
              href="mailto:hrishikeshreddyg@gmail.com"
              className="group flex items-start gap-4 text-gray-400 p-6 border border-white/10 bg-white/5 hover:border-terminal-green transition-colors text-left"
            >
              <div className="w-10 h-10 rounded bg-terminal-green/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-terminal-green" />
              </div>
              <div>
                <span className="text-[10px] text-terminal-green tracking-widest font-bold block mb-2">EMAIL</span>
                <span className="text-white font-bold text-sm group-hover:text-terminal-green transition-colors block">hrishikeshreddyg@gmail.com</span>
                <span className="text-xs text-gray-500 mt-1 block">Preferred contact channel</span>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="http://www.linkedin.com/in/gavinolla-hrishikesh-reddy-b3b800277/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 text-gray-400 p-6 border border-white/10 bg-white/5 hover:border-terminal-green transition-colors text-left"
            >
              <div className="w-10 h-10 rounded bg-terminal-green/10 flex items-center justify-center shrink-0">
                <Linkedin className="w-5 h-5 text-terminal-green" />
              </div>
              <div>
                <span className="text-[10px] text-terminal-green tracking-widest font-bold block mb-2">LINKEDIN</span>
                <span className="text-white font-bold text-sm group-hover:text-terminal-green transition-colors block">Gavinolla Hrishikesh Reddy</span>
                <span className="text-xs text-gray-500 mt-1 block">Connect professionally</span>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/hrishikesh-reddi"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 text-gray-400 p-6 border border-white/10 bg-white/5 hover:border-terminal-green transition-colors text-left"
            >
              <div className="w-10 h-10 rounded bg-terminal-green/10 flex items-center justify-center shrink-0">
                <Github className="w-5 h-5 text-terminal-green" />
              </div>
              <div>
                <span className="text-[10px] text-terminal-green tracking-widest font-bold block mb-2">GITHUB</span>
                <span className="text-white font-bold text-sm group-hover:text-terminal-green transition-colors block">github.com/hrishikesh-reddi</span>
                <span className="text-xs text-gray-500 mt-1 block">View source &amp; projects</span>
              </div>
            </a>
          </div>

          {/* CTA */}
          <a
            href="mailto:hrishikeshreddyg@gmail.com"
            className="group relative px-10 py-4 bg-terminal-green text-terminal-black border border-terminal-green font-bold text-base hover:bg-terminal-white hover:text-terminal-black transition-all inline-flex items-center gap-3"
          >
            <Mail className="w-4 h-4" />
            SEND AN EMAIL
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 border border-terminal-green/30 translate-x-1 translate-y-1 -z-10" />
          </a>

          <p className="text-xs text-gray-600 mt-6">Based in Hyderabad, India — open to remote and on-site roles.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 border-t border-white/10 bg-terminal-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Terminal className="w-5 h-5 text-terminal-green" />
              <span className="font-bold tracking-tighter">G_HRISHIKESH_REDDY</span>
            </div>
            <div className="flex gap-6 flex-wrap">
              <a href="https://github.com/hrishikesh-reddi" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-green transition-colors flex items-center gap-2 text-xs"><Github className="w-4 h-4" /> GITHUB</a>
              <a href="http://www.linkedin.com/in/gavinolla-hrishikesh-reddy-b3b800277/" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-green transition-colors flex items-center gap-2 text-xs"><Globe className="w-4 h-4" /> LINKEDIN</a>
              <a href="https://x.com/hrishikeshRede" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-green transition-colors flex items-center gap-2 text-xs"><Twitter className="w-4 h-4" /> TWITTER</a>
              <a href="https://www.youtube.com/@HrishikeshReddyGavinolla-j6k" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-green transition-colors flex items-center gap-2 text-xs"><Youtube className="w-4 h-4" /> YOUTUBE</a>
              <a href="https://blogs-pi-gilt.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-green transition-colors flex items-center gap-2 text-xs"><Code className="w-4 h-4" /> BLOGS</a>
            </div>
          </div>

          <div className="text-right space-y-2">
            <p className="text-xs text-gray-500">
              HYDERABAD, INDIA
            </p>
            <p className="text-xs text-gray-600">
              © 2026 GAVINOLLA HRISHIKESH REDDY.
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 left-8 z-50 w-11 h-11 border border-terminal-green/60 bg-black/80 backdrop-blur flex items-center justify-center text-terminal-green hover:bg-terminal-green hover:text-black transition-all"
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
