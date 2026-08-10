import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { data } from './data/portfolioData';

// Custom SVG for GitHub
const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

// Custom SVG for LinkedIn
const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const gradients = [
  "from-zinc-800 to-zinc-900",
  "from-red-900/40 to-zinc-900",
  "from-zinc-800 to-black",
  "from-neutral-800 to-zinc-900"
];

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 brutalist-nav">
    <div className="w-full px-6 md:px-12 h-24 flex items-center justify-between">
      <div className="font-bold text-3xl tracking-tighter">
        SRIRAGUL<span className="text-accent"></span>
      </div>
      <div className="hidden md:flex gap-10 text-sm font-bold tracking-widest">
        <a href={data.profile.github} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">
          <GithubIcon size={16} /> GITHUB
        </a>
        <a href={data.profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">
          <LinkedinIcon size={16} /> LINKEDIN
        </a>
        {/* Updated Resume Link Here */}
        <a href={data.profile.resume} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors text-accent flex items-center gap-2">
          <FileText size={16} /> RESUME
        </a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="min-h-screen pt-40 px-6 md:px-12 relative overflow-hidden flex flex-col justify-center">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 opacity-[0.03] pointer-events-none">
      <h1 className="text-[20vw] font-bold tracking-tighter leading-none text-foreground">SRIRAGUL</h1>
    </div>

    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h2 className="text-xs font-mono text-accent mb-6 tracking-widest">FULL STACK & AI ENGINEERING</h2>
        <div className="bg-foreground text-background p-8 md:p-12 inline-block max-w-2xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.9] normal-case">
            DESIGNING & BUILDING STRUCTURED SYSTEMS FOR REAL-WORLD IMPACT.
          </h1>
        </div>
        <div className="mt-12 flex gap-6">
          <a href="#projects" className="solid-button">EXPLORE WORK <ArrowRight size={20} /></a>
        </div>
      </motion.div>
      
      <div className="text-left lg:text-right">
        <h2 className="text-[12rem] lg:text-[15rem] font-bold leading-[0.8] tracking-tighter text-divider">
          20<br/>26
        </h2>
      </div>
    </div>
    
    <div className="absolute left-12 top-1/2 text-muted text-xs hidden md:block">+</div>
    <div className="absolute right-12 top-1/2 text-muted text-xs hidden md:block">+</div>
  </section>
);

const Manifesto = () => (
  <section className="py-40 px-6 md:px-12 border-t border-divider bg-[#020202]">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-24 leading-none">BUILDING SOFTWARE<br/>SHOULDN'T FEEL THIS HARD</h2>
      
      <ul className="space-y-12 text-xl md:text-2xl font-bold tracking-wide text-left md:text-center mx-auto max-w-4xl">
        <li className="text-muted"><span className="text-foreground">¬ ENDLESS HOURS</span> TRYING TO CONNECT FRONTEND TO BACKEND</li>
        <li className="text-muted"><span className="text-foreground">¬ OVERCOMPLICATED</span> AI TOOLS THAT DELIVER GENERIC RESULTS</li>
        <li className="text-muted"><span className="text-foreground">¬ WEEKS OF DEBUGGING</span> WITH NO REAL PROGRESS</li>
        <li className="text-muted"><span className="text-foreground">¬ DELAYS IN DEVELOPMENT</span> THAT KEEP PUSHING YOUR LAUNCH</li>
        <li className="text-muted"><span className="text-foreground">¬ CONSTANT REVISIONS</span> BECAUSE THE ARCHITECTURE WAS WEAK</li>
      </ul>
    </div>
  </section>
);

const About = () => (
  <section className="py-40 px-6 md:px-12 border-t border-divider">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">
      <div className="md:col-span-3">
        <h3 className="text-accent font-mono text-xs tracking-widest mb-8">ABOUT ME</h3>
        <ArrowRight className="text-foreground hidden md:block" size={32} />
      </div>
      <div className="md:col-span-9">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.1] mb-12 normal-case">
          I AM A STUDENT WHO IS A FULL STACK DEVELOPER FOCUSED ON BUILDING STRUCTURED, SCALABLE DIGITAL EXPERIENCES. BLENDING AI INTEGRATION WITH BACKEND ARCHITECTURE, HIS WORK GOES BEYOND SYNTAX—SHAPING HOW PRODUCTS FUNCTION, GROW, AND DELIVER REAL-WORLD IMPACT.
        </h2>
        <a href={data.profile.linkedin} target="_blank" rel="noreferrer" className="outline-button">MORE ABOUT ME</a>
      </div>
    </div>
  </section>
);

const ProjectsGallery = () => (
  <section id="projects" className="py-32 border-t border-divider overflow-hidden">
    <div className="flex justify-between px-6 md:px-12 mb-12 font-mono text-xs text-muted tracking-widest">
      <span>01</span>
      <span>∞</span>
      <span>{data.projects.length < 10 ? `0${data.projects.length}` : data.projects.length}</span>
    </div>
    
    <div className="flex overflow-x-auto hide-scrollbar gap-2 px-6 md:px-12 pb-16 snap-x snap-mandatory">
      {data.projects.map((project, idx) => (
        <div key={idx} className="min-w-[90vw] md:min-w-[55vw] h-[70vh] shrink-0 relative group snap-center border border-divider bg-background">
          <div className={`absolute inset-0 bg-gradient-to-br ${gradients[idx % gradients.length]} opacity-30 group-hover:opacity-70 transition-opacity duration-700`}></div>
          
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
              <div className="flex gap-2 flex-wrap">
                {project.technologies.slice(0, 2).map((tech, i) => (
                  <span key={i} className="bg-foreground text-background px-4 py-2 text-xs font-bold tracking-widest">{tech}</span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noreferrer" className="w-16 h-16 bg-foreground text-background flex items-center justify-center hover:bg-accent hover:text-foreground transition-colors rounded-none">
                <ArrowUpRight size={32} />
              </a>
            </div>
            
            <div className="max-w-2xl">
              <h3 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-none">{project.title}</h3>
              <p className="text-lg text-muted normal-case font-sans tracking-normal leading-relaxed">{project.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
    
    <div className="flex flex-col md:flex-row justify-between px-6 md:px-12 font-mono text-xs text-accent mt-8 tracking-widest gap-4">
      <span>• 02</span>
      <span className="text-center">THE STRUGGLE IS REAL</span>
      <span className="text-muted text-right">© 2026</span>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="bg-background min-h-screen text-foreground">
      <Navbar />
      <Hero />
      <Manifesto />
      <About />
      <ProjectsGallery />
    </div>
  );
}