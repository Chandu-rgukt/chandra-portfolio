import { motion } from 'framer-motion';
import { ArrowDown, Download, Sparkles } from 'lucide-react';
import ParticleField from './ParticleField';


const HeroSection = () => {
  const nameLetters = "Chandra Sekhar Baddipudi".split("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.5,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const taglineVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.5,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleField />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-magenta/10 rounded-full blur-[100px] animate-pulse-glow animation-delay-500" />

      <div className="relative z-20 container mx-auto px-6 text-center">
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
            delay: 0.2
          }}
          className="relative mx-auto mb-8 w-32 h-32 md:w-40 md:h-40"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-primary animate-spin-slow opacity-50" />
          <div className="absolute inset-1 rounded-full bg-background" />
          <img
            src="https://ik.imagekit.io/chandujnv/WhatsApp%20Image%202026-02-09%20at%205.18.01%20PM.jpeg"
            alt="Chandra Sekhar Baddipudi"
            className="absolute inset-2 rounded-full object-cover w-[calc(100%-16px)] h-[calc(100%-16px)]"
          />
          <motion.div
            className="absolute -right-2 -top-2 p-2 rounded-full bg-card border border-primary/50"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4 text-primary" />
          </motion.div>
        </motion.div>

        {/* Name with staggered letters */}
        <motion.h1
          className="font-display text-4xl md:text-6xl lg:text-8xl font-bold mb-6 perspective-1000"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {nameLetters.map((letter, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className={`inline-block ${letter === " " ? "w-4" : ""} gradient-text`}
              style={{
                display: letter === " " ? "inline-block" : "inline-block",
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={taglineVariants}
          initial="hidden"
          animate="visible"
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          <span className="text-primary">Fresher Full Stack Web Developer</span>
          {" "}&bull;{" "}
          <span className="text-foreground/80">MERN</span>
          {" "}&bull;{" "}
          <span className="text-neon-magenta">AI-Driven Apps</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#projects"
            className="btn-primary group flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore My Work
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>

          <motion.a
            href="https://drive.google.com/file/d/11HswfbxjaVp6dwRMGysAYatR12vyC6rn/view"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline group flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-4 h-4 group-hover:animate-bounce-subtle" />
            Download Resume
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
