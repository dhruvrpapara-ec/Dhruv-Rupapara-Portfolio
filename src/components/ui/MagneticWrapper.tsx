import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const MagneticWrapper = ({ 
  children, 
  className = '', 
  strength = 40 
}: { 
  children: React.ReactNode, 
  className?: string,
  strength?: number 
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Springs for smooth pull and release
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    // Don't apply magnetic effect on touch devices
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;

    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    
    // Calculate distance from center of element
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    // Apply strength modifier
    x.set(middleX * (strength / 100));
    y.set(middleY * (strength / 100));
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex cursor-pointer ${className}`}
      style={{ x, y }}
    >
      {children}
    </motion.div>
  );
};
