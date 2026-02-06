import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface Skill {
  name: string;
  category: string;
  color: string;
}

const skills: Skill[] = [
  // Languages
  { name: "JavaScript", category: "Languages", color: "#f7df1e" },
  { name: "TypeScript", category: "Languages", color: "#3178c6" },
  { name: "Python", category: "Languages", color: "#3776ab" },
  { name: "C++", category: "Languages", color: "#00599c" },
  // Frontend
  { name: "React", category: "Frontend", color: "#61dafb" },
  { name: "Tailwind", category: "Frontend", color: "#06b6d4" },
  { name: "HTML5", category: "Frontend", color: "#e34f26" },
  { name: "CSS3", category: "Frontend", color: "#1572b6" },
  // Backend
  { name: "Node.js", category: "Backend", color: "#339933" },
  { name: "Express.js", category: "Backend", color: "#ffffff" },
  // Database
  { name: "MongoDB", category: "Database", color: "#47a248" },
  { name: "SQL", category: "Database", color: "#4479a1" },
  // AI
  { name: "OpenAI", category: "AI", color: "#00a67e" },
  { name: "ChatGPT APIs", category: "AI", color: "#74aa9c" },
];

const SkillOrb = ({ skill, index }: { skill: Skill; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { stiffness: 150, damping: 15 };
  const rotateX = useSpring(useTransform(y, [-50, 50], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(x, [-50, 50], [-15, 15]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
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
      initial={{ opacity: 0, scale: 0, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: index * 0.05,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="perspective-1000"
    >
      <motion.div
        className="relative group cursor-pointer"
        whileHover={{ scale: 1.1, z: 20 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl blur-xl"
          style={{ backgroundColor: skill.color }}
          animate={{ opacity: isHovered ? 0.4 : 0.1 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Card */}
        <div 
          className="relative glass rounded-2xl p-6 text-center"
          style={{ 
            borderColor: isHovered ? skill.color : 'transparent',
            borderWidth: '1px',
            borderStyle: 'solid',
          }}
        >
          {/* Skill name */}
          <motion.span
            className="font-display font-semibold text-lg block"
            style={{ color: isHovered ? skill.color : 'hsl(var(--foreground))' }}
          >
            {skill.name}
          </motion.span>
          
          {/* Category tag */}
          <motion.span
            className="text-xs text-muted-foreground mt-2 block uppercase tracking-wider"
            animate={{ opacity: isHovered ? 1 : 0.7 }}
          >
            {skill.category}
          </motion.span>

          {/* Animated dot */}
          <motion.div
            className="absolute top-3 right-3 w-2 h-2 rounded-full"
            style={{ backgroundColor: skill.color }}
            animate={{ 
              scale: isHovered ? [1, 1.5, 1] : 1,
              opacity: isHovered ? 1 : 0.5,
            }}
            transition={{ duration: 0.5, repeat: isHovered ? Infinity : 0 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const categories = [...new Set(skills.map(s => s.category))];

  return (
    <section 
      ref={sectionRef} 
      id="skills" 
      className="relative py-32 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span 
            className="text-primary text-sm uppercase tracking-[0.3em] mb-4 block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Tech Arsenal
          </motion.span>
          <h2 className="section-title gradient-text">
            Skills
          </h2>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category, index) => (
            <motion.span
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="skill-chip"
            >
              {category}
            </motion.span>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <SkillOrb key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
