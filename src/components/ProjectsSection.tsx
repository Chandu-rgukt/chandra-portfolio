import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  liveUrl: string;
  codeUrl?: string;
  tech: string[];
  gradient: string;
}

const projects: Project[] = [
  {
    title: "CrewChat",
    description: "Real-time messaging platform with modern UI and instant communication features.",
    liveUrl: "https://crewchat.vercel.app/",
    tech: ["React", "Socket.IO", "Node.js", "MongoDB"],
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    title: "QuickBlog AI",
    description: "AI-powered blogging platform that generates engaging content using advanced AI models.",
    liveUrl: "https://quick-blog-nu-liart.vercel.app/",
    tech: ["React", "OpenAI", "Node.js", "Express"],
    gradient: "from-purple-500 to-pink-600"
  },
  {
    title: "AI Resume Builder",
    description: "Smart resume builder with AI suggestions for crafting professional resumes.",
    liveUrl: "https://resume-builder-frontend-eta.vercel.app/",
    tech: ["React", "AI/ML", "Tailwind", "Node.js"],
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    title: "E-Cart Application",
    description: "Full-featured e-commerce platform with cart, checkout, and payment integration.",
    liveUrl: "https://ecart-frontend-lac.vercel.app/login",
    tech: ["React", "Redux", "Node.js", "MongoDB"],
    gradient: "from-orange-500 to-red-600"
  },
  {
    title: "Note Pad App",
    description: "Clean and intuitive note-taking application with rich text support.",
    liveUrl: "https://github.com/Chandu-rgukt/note-pad",
    codeUrl: "https://github.com/Chandu-rgukt/note-pad",
    tech: ["React", "LocalStorage", "CSS"],
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    title: "Inventory Management",
    description: "Comprehensive inventory tracking system for efficient stock management.",
    liveUrl: "https://inventory-management-three-silk.vercel.app/",
    tech: ["React", "Node.js", "MongoDB", "Charts"],
    gradient: "from-indigo-500 to-purple-600"
  },
  {
    title: "Authentication App",
    description: "Secure authentication system with login, signup, and session management.",
    liveUrl: "https://chandunxt22.ccbp.tech/login",
    tech: ["React", "JWT", "Node.js", "Security"],
    gradient: "from-rose-500 to-pink-600"
  }
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { stiffness: 100, damping: 15 };
  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), springConfig);
  const scale = useSpring(isHovered ? 1.05 : 1, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className="flex-shrink-0 w-[350px] md:w-[400px] perspective-1000"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
    >
      <div className="relative h-[450px] rounded-3xl overflow-hidden glass group">
        {/* Gradient background */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
        />
        
        {/* Animated border */}
        <motion.div
          className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-clip-border`}
          style={{
            background: isHovered 
              ? `linear-gradient(135deg, ${project.gradient.includes('cyan') ? '#22d3ee' : project.gradient.includes('purple') ? '#a855f7' : '#f97316'} 0%, transparent 50%)` 
              : 'transparent',
            opacity: isHovered ? 0.5 : 0,
          }}
        />

        {/* Content */}
        <div className="relative h-full flex flex-col p-8">
          {/* Project number */}
          <motion.span
            className="text-6xl font-display font-bold text-white/5 absolute top-4 right-6"
            animate={{ opacity: isHovered ? 0.1 : 0.05 }}
          >
            {String(index + 1).padStart(2, '0')}
          </motion.span>

          {/* Title */}
          <motion.h3
            className={`font-display text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}
            animate={{ x: isHovered ? 10 : 0 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {project.title}
          </motion.h3>

          {/* Description */}
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-foreground/80"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Spacer */}
          <div className="flex-grow" />

          {/* Action buttons */}
          <div className="flex gap-4">
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r ${project.gradient} text-white font-semibold`}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </motion.a>
            
            {project.codeUrl && (
              <motion.a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-3 rounded-xl border border-white/20 text-foreground hover:bg-white/5 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5" />
              </motion.a>
            )}
          </div>
        </div>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full"
          animate={{ x: isHovered ? '200%' : '-100%' }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 420;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      ref={containerRef}
      id="projects" 
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/50 to-transparent" />
      
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.span 
            className="text-primary text-sm uppercase tracking-[0.3em] mb-4 block"
          >
            Portfolio
          </motion.span>
          <h2 className="section-title gradient-text mb-6">
            Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my work — from AI-powered applications to real-time systems.
          </p>
        </motion.div>
      </div>

      {/* Horizontal scroll container */}
      <div className="relative">
        {/* Navigation arrows */}
        <motion.button
          onClick={() => scroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full glass hover:bg-white/10 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
        
        <motion.button
          onClick={() => scroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full glass hover:bg-white/10 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>

        {/* Projects scroll area */}
        <div 
          ref={scrollRef}
          className="flex gap-8 px-8 md:px-16 overflow-x-auto scrollbar-hide pb-8"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {projects.map((project, index) => (
            <div key={project.title} style={{ scrollSnapAlign: 'center' }}>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex justify-center gap-2 mt-8"
      >
        {projects.map((_, index) => (
          <motion.div
            key={index}
            className="w-2 h-2 rounded-full bg-primary/30"
            whileHover={{ scale: 1.5, backgroundColor: 'hsl(var(--primary))' }}
          />
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
