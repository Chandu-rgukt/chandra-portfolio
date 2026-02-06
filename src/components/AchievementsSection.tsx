import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useSpring, useMotionValue } from 'framer-motion';
import { Award, Code, Brain, BookOpen } from 'lucide-react';

interface Achievement {
  icon: typeof Award;
  title: string;
  value: string | number;
  suffix?: string;
  description: string;
  color: string;
}

const achievements: Achievement[] = [
  {
    icon: Code,
    title: "DSA Problems",
    value: 200,
    suffix: "+",
    description: "Solved on LeetCode",
    color: "from-cyan-400 to-cyan-600"
  },
  {
    icon: Brain,
    title: "Deep Learning",
    value: "NPTEL",
    description: "Certified Course",
    color: "from-purple-400 to-purple-600"
  },
  {
    icon: BookOpen,
    title: "OO System Design",
    value: "NPTEL",
    description: "Object-Oriented Design",
    color: "from-pink-400 to-pink-600"
  },
  {
    icon: Award,
    title: "LLMs",
    value: "NPTEL",
    description: "Large Language Models",
    color: "from-amber-400 to-orange-600"
  }
];

const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return unsubscribe;
  }, [springValue]);

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  );
};

const AchievementCard = ({ achievement, index }: { achievement: Achievement; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.15,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group perspective-1000"
    >
      <motion.div
        className="glass rounded-2xl p-8 h-full relative overflow-hidden"
        animate={{ 
          rotateY: isHovered ? 5 : 0,
          rotateX: isHovered ? -5 : 0,
          z: isHovered ? 20 : 0
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Gradient overlay */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
        />
        
        {/* Floating particles */}
        {isHovered && (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-1 h-1 rounded-full bg-gradient-to-r ${achievement.color}`}
                initial={{ 
                  x: "50%", 
                  y: "50%",
                  opacity: 0 
                }}
                animate={{ 
                  x: `${50 + (Math.random() - 0.5) * 100}%`,
                  y: `${50 + (Math.random() - 0.5) * 100}%`,
                  opacity: [0, 1, 0]
                }}
                transition={{ 
                  duration: 1.5,
                  delay: i * 0.1,
                  repeat: Infinity
                }}
              />
            ))}
          </>
        )}

        {/* Icon */}
        <motion.div
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${achievement.color} p-[1px] mb-6`}
          animate={{ 
            rotate: isHovered ? [0, -10, 10, 0] : 0,
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
            <achievement.icon className="w-7 h-7 text-foreground" />
          </div>
        </motion.div>

        {/* Value */}
        <motion.div
          className={`font-display text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}
        >
          {typeof achievement.value === 'number' ? (
            <AnimatedCounter value={achievement.value} suffix={achievement.suffix} />
          ) : (
            achievement.value
          )}
        </motion.div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-foreground mb-1">
          {achievement.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground">
          {achievement.description}
        </p>

        {/* Bottom glow line */}
        <motion.div
          className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${achievement.color}`}
          initial={{ width: 0 }}
          animate={{ width: isHovered ? "100%" : "0%" }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
};

const AchievementsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section 
      ref={sectionRef}
      id="achievements" 
      className="relative py-32 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-neon-magenta/5 rounded-full blur-[100px]" />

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
          >
            Milestones
          </motion.span>
          <h2 className="section-title gradient-text">
            Achievements
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => (
            <AchievementCard 
              key={achievement.title} 
              achievement={achievement} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
