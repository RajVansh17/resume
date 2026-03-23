import { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronDown, 
  ChevronUp, 
  Code2, 
  Palette, 
  Globe, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';



// --- Sub-components ---

/**
 * SkillCard Component
 * Displays a skill with an icon and hover effect.
 */
const SkillCard = ({ name, icon: Icon, color }: { name: string, icon: any, color: string }) => (
  <div className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center">
    <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
      <Icon className="text-white w-6 h-6" />
    </div>
    <h3 className="font-semibold text-slate-800">{name}</h3>
  </div>
);

/**
 * ProjectCard Component
 * Displays a project with an expandable details section.
 */
const ProjectCard = ({ title, description, details, image }: { title: string, description: string, details: string, image: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="h-48 bg-slate-200 relative overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          {description}
        </p>
        
        {/* Expandable Section using useState */}
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-6 p-4 bg-slate-50 rounded-xl text-sm text-slate-700 border-l-4 border-brand"
          >
            {details}
          </motion.div>
        )}

        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-brand font-semibold hover:text-brand-hover transition-colors group"
        >
          {isExpanded ? 'Show Less' : 'View Details'}
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} className="group-hover:translate-y-0.5 transition-transform" />}
        </button>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [showFullAbout, setShowFullAbout] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-bottom border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold text-brand tracking-tight">Alex.dev</div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-brand transition-colors">About</a>
            <a href="#skills" className="hover:text-brand transition-colors">Skills</a>
            <a href="#projects" className="hover:text-brand transition-colors">Projects</a>
            <a href="#contact" className="hover:text-brand transition-colors">Contact</a>
          </div>
          <button className="bg-brand text-white px-6 py-2.5 rounded-full font-semibold hover:bg-brand-hover transition-all shadow-sm hover:shadow-md active:scale-95">
            Hire Me
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-24 px-6 relative overflow-hidden">
        {/* Decorative Background Shapes */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-brand/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-brand/10 text-brand rounded-full text-sm font-bold mb-6">
              Available for new opportunities
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Building simple, <span className="text-brand">impactful</span> web experiences.
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
              Hi, I'm Alex. I specialize in creating clean, user-centered digital products that solve real problems. Let's build something great together.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects" 
                className="bg-brand text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-hover transition-all flex items-center gap-2 shadow-lg shadow-brand/20 hover:shadow-xl hover:shadow-brand/30 hover:-translate-y-0.5"
              >
                View My Work <ArrowRight size={20} />
              </a>
              <a 
                href="#contact" 
                className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] bg-slate-200 overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://picsum.photos/seed/alex-profile/800/800" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-50 flex items-center gap-4 -rotate-3">
              <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center">
                <Zap className="text-white" />
              </div>
              <div>
                <div className="font-bold text-slate-900">5+ Years</div>
                <div className="text-sm text-slate-500">Experience</div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-surface p-10 md:p-16 rounded-[3rem] shadow-sm border border-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <div className="w-8 h-1 bg-brand rounded-full" /> About Me
            </h2>
            <div className="text-lg text-slate-600 leading-relaxed space-y-6">
              <p>
                I'm a passionate Full Stack Developer with a background in design. I believe that the best software isn't just functional—it's intuitive, accessible, and delightful to use. 
              </p>
              
              {/* Conditional Rendering with useState */}
              {showFullAbout ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <p>
                    My journey started in graphic design, but I quickly realized that I wanted to bring my designs to life. Over the last few years, I've worked with startups and established companies to build scalable web applications using React, Node.js, and modern cloud infrastructure.
                  </p>
                  <p>
                    When I'm not coding, you'll find me exploring mountain trails, experimenting with new recipes, or contributing to open-source projects. I'm always looking for new challenges and ways to grow as a developer.
                  </p>
                </motion.div>
              ) : (
                <p className="opacity-60 italic">Click below to learn more about my journey...</p>
              )}

              <button 
                onClick={() => setShowFullAbout(!showFullAbout)}
                className="text-brand font-bold flex items-center gap-2 hover:underline underline-offset-4"
              >
                {showFullAbout ? 'Read Less' : 'Read More About My Journey'}
                {showFullAbout ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Core Expertise</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              A collection of tools and technologies I use to bring ideas to life.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <SkillCard name="Frontend" icon={Globe} color="bg-blue-500" />
            <SkillCard name="Backend" icon={Code2} color="bg-emerald-500" />
            <SkillCard name="UI Design" icon={Palette} color="bg-purple-500" />
            <SkillCard name="Performance" icon={Zap} color="bg-amber-500" />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
              <p className="text-slate-500 max-w-xl">
                Real-world solutions built with precision and care.
              </p>
            </div>
            <a href="#" className="flex items-center gap-2 text-brand font-bold hover:gap-3 transition-all">
              View all on GitHub <ExternalLink size={18} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard 
              title="EcoTrack Dashboard"
              description="A real-time environmental monitoring platform for sustainable cities."
              details="Built with React and D3.js, this dashboard visualizes air quality and energy consumption data across 50+ urban centers. Features include predictive analytics and automated reporting."
              image="https://picsum.photos/seed/project1/800/600"
            />
            <ProjectCard 
              title="Lumina E-Commerce"
              description="A high-performance online store for luxury lighting fixtures."
              details="Focused on speed and SEO, this project uses Next.js and Stripe for a seamless checkout experience. Achieved a 98+ Lighthouse performance score."
              image="https://picsum.photos/seed/project2/800/600"
            />
            <ProjectCard 
              title="TaskFlow Pro"
              description="A collaborative task management tool for remote creative teams."
              details="Implemented real-time updates using WebSockets and a drag-and-drop interface. Designed to minimize cognitive load and maximize team focus."
              image="https://picsum.photos/seed/project3/800/600"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-brand p-12 md:p-20 rounded-[4rem] shadow-2xl shadow-brand/20 text-white relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-white/10 rounded-full" />

            <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Let's start a project</h2>
            <p className="text-brand-50 text-xl mb-12 opacity-90 relative z-10">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 relative z-10">
              <a 
                href="mailto:hello@example.com" 
                className="bg-white text-brand px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-slate-50 transition-all hover:scale-105"
              >
                <Mail size={20} /> Email Me
              </a>
              <div className="flex gap-4">
                <a 
                  href="#" 
                  className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
                <a 
                  href="#" 
                  className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>
          
          <footer className="mt-20 text-slate-400 text-sm">
            <p>© 2026 Alex.dev. Built with React & Tailwind CSS.</p>
          </footer>
        </div>
      </section>
    </div>
  );
}
