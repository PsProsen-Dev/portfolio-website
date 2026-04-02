"use client";

import { motion } from "framer-motion";
import { Github, Mail, MapPin, Rocket, Brain, Users, TrendingUp, ExternalLink, Code, Database, Zap } from "lucide-react";

const projects = [
  {
    name: "Google Maps Lead Scraper",
    description: "Autonomous lead discovery and qualification system",
    icon: <Database className="w-6 h-6" />,
    repo: "https://github.com/PsProsen-Dev/google-maps-lead-scraper",
    tags: ["Python", "Google Maps API", "CRM"]
  },
  {
    name: "JustDial Lead API",
    description: "Hyperlocal lead intelligence for Indian markets",
    icon: <Database className="w-6 h-6" />,
    repo: "https://github.com/PsProsen-Dev/justdial-lead-api",
    tags: ["Python", "Web Scraping", "India"]
  },
  {
    name: "Local LLM on Android",
    description: "Deploy LLMs on Android via Termux + Ollama",
    icon: <Brain className="w-6 h-6" />,
    repo: "https://github.com/PsProsen-Dev/ollama-termux-android",
    tags: ["Ollama", "Termux", "Edge AI"]
  },
  {
    name: "Pabbly AI Workflow",
    description: "Multi-step automation with AI enrichment",
    icon: <Zap className="w-6 h-6" />,
    repo: "https://github.com/PsProsen-Dev/pabbly-ai-workflow",
    tags: ["Pabbly", "Automation", "AI"]
  },
  {
    name: "WDM Autonomous Agents",
    description: "6-agent system running agency 24/7",
    icon: <Users className="w-6 h-6" />,
    repo: "https://github.com/PsProsen-Dev/wdm-autonomous-agents",
    tags: ["Multi-Agent", "Python", "Autonomous"]
  },
  {
    name: "AI Agent Swarm",
    description: "Multi-agent orchestration framework",
    icon: <Brain className="w-6 h-6" />,
    repo: "https://github.com/PsProsen-Dev/ai-agent-swarm",
    tags: ["Orchestration", "Async", "Framework"]
  },
  {
    name: "REST API Connectors",
    description: "Reusable API integration library",
    icon: <Code className="w-6 h-6" />,
    repo: "https://github.com/PsProsen-Dev/rest-api-connectors",
    tags: ["API", "Integration", "Library"]
  },
  {
    name: "WDM Agency Starter",
    description: "Next.js agency website with AI",
    icon: <Rocket className="w-6 h-6" />,
    repo: "https://github.com/PsProsen-Dev/wdm-agency-starter",
    tags: ["Next.js", "React", "AI"]
  }
];

const skills = [
  { name: "Agentic Systems", icon: <Brain className="w-5 h-5" /> },
  { name: "Multi-Agent Orchestration", icon: <Users className="w-5 h-5" /> },
  { name: "AI Automation", icon: <Zap className="w-5 h-5" /> },
  { name: "REST API Integration", icon: <Code className="w-5 h-5" /> },
  { name: "Local LLM Deployment", icon: <Database className="w-5 h-5" /> },
  { name: "Lead Generation Systems", icon: <TrendingUp className="w-5 h-5" /> }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-6"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-4xl font-bold">
              P
            </div>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="text-gradient">Prosenjit Paul</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 mb-2">
            AI Automation Entrepreneur · Agentic Systems Architect
          </p>
          
          <p className="text-lg text-slate-500 mb-6">
            Founder, <span className="text-primary-400">We Digital Mitra (WDM)</span>
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <a
              href="https://github.com/PsProsen-Dev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg transition"
            >
              <Github className="w-5 h-5" />
              <span>@PsProsen-Dev</span>
            </a>
            <a
              href="mailto:prosen@wedigitalmitra.com"
              className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 px-6 py-3 rounded-lg transition"
            >
              <Mail className="w-5 h-5" />
              <span>Email Me</span>
            </a>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-slate-500">
            <MapPin className="w-4 h-4" />
            <span>Kolkata, West Bengal, India</span>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            Self-taught AI builder running <span className="text-primary-400 font-semibold">We Digital Mitra</span> — 
            a fully <span className="text-accent-400 font-semibold">autonomous AI-powered digital agency</span> where 
            the entire operational workforce consists of AI agents. As the <span className="text-primary-400 font-semibold">sole human</span> in the organization, 
            every business function executes autonomously, 24/7, with zero human intervention.
          </p>
          <p className="text-slate-400 text-base italic">
            &quot;I did not learn AI in a classroom. I learned it by building a company that runs without me.&quot;
          </p>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Core Competencies</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-slate-800/50 p-4 rounded-lg text-center hover:bg-slate-800 transition"
            >
              <div className="flex justify-center mb-2 text-primary-400">{skill.icon}</div>
              <p className="text-sm text-slate-300">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Portfolio Projects</h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          All projects are live on GitHub — built with autonomous agent orchestration
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.name}
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-primary-500 transition group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-primary-400">{project.icon}</div>
                <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-primary-400 transition" />
              </div>
              
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-400 transition">
                {project.name}
              </h3>
              
              <p className="text-slate-400 text-sm mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* WDM Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-primary-900/50 to-accent-900/50 rounded-2xl p-8 md:p-12 border border-primary-700"
        >
          <div className="flex items-center gap-3 mb-6">
            <Rocket className="w-8 h-8 text-primary-400" />
            <h2 className="text-3xl font-bold">We Digital Mitra</h2>
          </div>
          
          <p className="text-slate-300 text-lg mb-6">
            A live, production-grade digital services agency operated entirely by AI agents. 
            The same autonomous infrastructure is deployed for WDM&apos;s clients — their complete 
            commercial pipeline runs end-to-end without the client needing to be present.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-400 mb-1">6+</div>
              <div className="text-slate-400 text-sm">Autonomous Agents</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-400 mb-1">24/7</div>
              <div className="text-slate-400 text-sm">Operations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-400 mb-1">0</div>
              <div className="text-slate-400 text-sm">Human Intervention</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-400 mb-1">100%</div>
              <div className="text-slate-400 text-sm">Autonomous</div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <a
              href="https://github.com/PsProsen-Dev/wdm-autonomous-agents"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 px-6 py-3 rounded-lg transition"
            >
              <Github className="w-5 h-5" />
              <span>View WDM on GitHub</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
          <p className="text-slate-400 mb-8">
            Open to AI research opportunities, collaborations, and speaking engagements.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:prosen@wedigitalmitra.com"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg transition"
            >
              <Mail className="w-5 h-5" />
              prosen@wedigitalmitra.com
            </a>
            <a
              href="mailto:psprosen.me@gmail.com"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg transition"
            >
              <Mail className="w-5 h-5" />
              psprosen.me@gmail.com
            </a>
          </div>
          
          <p className="text-slate-500 mt-8 text-sm">
            📍 Open to relocation — SF/Palo Alto ready within 8 weeks
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-slate-800">
        <div className="text-center text-slate-500 text-sm">
          <p>Built with Next.js, Tailwind CSS & Framer Motion</p>
          <p className="mt-2">
            © {new Date().getFullYear()} Prosenjit Paul ·{" "}
            <a href="https://github.com/PsProsen-Dev" className="text-primary-400 hover:underline">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
