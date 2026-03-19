'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updateEnabled = () => setEnabled(mediaQuery.matches);

    updateEnabled();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', updateEnabled);
    } else {
      mediaQuery.addListener(updateEnabled);
    }

    return () => {
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', updateEnabled);
      } else {
        mediaQuery.removeListener(updateEnabled);
      }
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const updateMousePosition = (event: MouseEvent) => {
      setVisible(true);
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        setHovering(false);
        return;
      }

      const interactiveTarget =
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('hover-target');

      setHovering(Boolean(interactiveTarget));
    };

    const handleMouseLeaveWindow = () => {
      setVisible(false);
      setHovering(false);
    };

    const handleMouseOut = (event: MouseEvent) => {
      if (event.relatedTarget === null) {
        handleMouseLeaveWindow();
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('blur', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('blur', handleMouseLeaveWindow);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      animate={{
        x: mousePosition.x - 18,
        y: mousePosition.y - 18,
        opacity: visible ? 1 : 0,
      }}
      transition={{
        x: { type: 'spring', stiffness: 240, damping: 24, mass: 0.45 },
        y: { type: 'spring', stiffness: 240, damping: 24, mass: 0.45 },
        opacity: { duration: 0.18 },
      }}
    >
      <motion.div
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/20 backdrop-blur-sm mix-blend-difference"
        animate={{
          scale: hovering ? 1.85 : 1,
          borderColor: hovering ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.6)',
          backgroundColor: hovering ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.2)',
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 18, mass: 0.35 }}
      >
        <motion.div
          className="h-2 w-2 rounded-full bg-black"
          animate={{
            scale: hovering ? 0.65 : 1,
            opacity: hovering ? 0.85 : 1,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </motion.div>
  );
}
