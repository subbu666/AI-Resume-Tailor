import { motion } from 'framer-motion';
import { ReactNode, useRef, useState } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  onClick: () => void;
  darkMode?: boolean;
}

export default function MagneticButton({ children, onClick }: MagneticButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={buttonRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className="group relative inline-flex items-center px-12 py-6 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 text-white font-bold text-xl overflow-hidden shadow-2xl hover:shadow-purple-500/50 transition-shadow duration-300"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-600"
        initial={{ x: '100%' }}
        whileHover={{ x: '0%' }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 100% 100%, rgba(255,255,255,0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.3) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <span className="relative z-10 flex items-center">
        {children}
      </span>
    </motion.button>
  );
}
