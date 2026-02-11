
import React from 'react';
import { motion } from 'framer-motion';

interface PlaceholderProps {
  label: string;
  width?: string;
  height?: string;
  className?: string;
  style?: React.CSSProperties;
  floating?: boolean;
}

const Placeholder: React.FC<PlaceholderProps> = ({ 
  label, 
  width = '100%', 
  height = '100%', 
  className = '', 
  style,
  floating = false
}) => {
  return (
    <motion.div 
      initial={floating ? { y: 0 } : false}
      animate={floating ? { 
        y: [0, -15, 0],
        rotate: style?.transform ? undefined : [0, 1, 0]
      } : false}
      transition={floating ? { 
        duration: 4 + Math.random() * 2, 
        repeat: Infinity, 
        ease: "easeInOut" 
      } : undefined}
      className={`bg-white/[0.02] border-2 border-dashed border-[#D4AF37]/30 rounded-xl flex items-center justify-center shadow-2xl overflow-hidden pointer-events-none ${className}`}
      style={{ width, height, ...style }}
    >
      <span className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">{label}</span>
      <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/5 to-transparent"></div>
    </motion.div>
  );
};

export default Placeholder;
