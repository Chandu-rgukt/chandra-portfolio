import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CursorGlow = () => {
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY, isVisible]);

  return (
    <motion.div
      className="fixed w-[600px] h-[600px] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full z-0"
      style={{
        left: cursorXSpring,
        top: cursorYSpring,
        background: 'radial-gradient(circle, hsl(190 100% 50% / 0.08) 0%, hsl(320 100% 60% / 0.04) 40%, transparent 70%)',
        opacity: isVisible ? 1 : 0,
      }}
    />
  );
};

export default CursorGlow;
