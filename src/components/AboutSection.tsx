import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Code2, Cpu, Zap, Globe } from 'lucide-react';

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const storyParts = [
    {
      icon: Code2,
      title: "Foundation",
      text: "A fresher full-stack developer with a rock-solid MERN foundation, ready to transform ideas into reality.",
      color: "from-neon-cyan to-neon-blue"
    },
    {
      icon: Cpu,
      title: "AI Integration",
      text: "Passionate about building AI-integrated applications using ChatGPT and prompt-based workflows.",
      color: "from-neon-purple to-neon-magenta"
    },
    {
      icon: Zap,
      title: "Real-Time",
      text: "Experienced in real-time systems using Socket.IO, delivering instant, responsive user experiences.",
      color: "from-neon-magenta to-neon-cyan"
    },
    {
      icon: Globe,
      title: "Performance",
      text: "Performance-focused mindset with a passion for creating interactive, memorable web experiences.",
      color: "from-neon-blue to-neon-purple"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section 
      ref={sectionRef} 
      id="about" 
      className="relative py-32 overflow-hidden"
    >
      {/* Background elements */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute top-1/4 -left-32 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[80px]"
      />
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
        className="absolute bottom-1/4 -right-32 w-64 h-64 bg-neon-magenta/5 rounded-full blur-[80px]"
      />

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
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            About Me
          </motion.span>
          <h2 className="section-title gradient-text">
            The Story
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {storyParts.map((part, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              <motion.div
                className="glass rounded-2xl p-8 h-full relative overflow-hidden"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Animated gradient border */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${part.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Icon */}
                <motion.div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-r ${part.color} p-[1px] mb-6`}
                  whileHover={{ rotate: 5 }}
                >
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <part.icon className="w-6 h-6 text-primary" />
                  </div>
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                  {part.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {part.text}
                </p>

                {/* Hover effect line */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${part.color} rounded-full`}
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
